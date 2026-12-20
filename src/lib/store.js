import React, {
  useContext,
  useRef,
  useState,
  useEffect,
  createContext,
} from "react";
import bcrypt from "bcryptjs";
import { storage, randomBytes } from "./device";
import { discoveryOrder } from "./catalog";
bcrypt.setRandomFallback(randomBytes);
const Context = createContext(null);
const blank = () => ({ favorites: [], saved: [], custom: [], excluded: [] });
const prefix = "sofra-atlasi-v1/";
const read = async (key, fallback) =>
  JSON.parse(await storage.getItem(prefix + key)) ?? fallback;
const write = (key, data) =>
  storage.setItem(prefix + key, JSON.stringify(data));
const recipeKey = (owner, id) => "recipe/" + owner + "/" + id;
async function loadLibrary(owner) {
  const data = await read("library/" + owner, blank());
  const custom = await Promise.all(
    data.custom.map((entry) =>
      typeof entry === "string" ? read(recipeKey(owner, entry), null) : entry,
    ),
  );
  return { ...data, custom: custom.filter(Boolean) };
}
export const useKitchen = () => useContext(Context);
export function KitchenProvider({ children }) {
  const [user, setUser] = useState(null),
    [library, setLibrary] = useState(blank),
    [ready, setReady] = useState(false),
    [notice, setNotice] = useState("");
  const current = useRef(null),
    latest = useRef(blank()),
    queue = useRef(Promise.resolve());
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const session = await read("session", null);
        if (session && mounted) {
          const data = await loadLibrary(session.id);
          if (mounted) {
            current.current = session;
            latest.current = data;
            setUser(session);
            setLibrary(data);
          }
        }
      } catch {
        if (mounted)
          setNotice("Yerel kayıtlar okunamadı. Cihaz depolamasını kontrol et.");
      } finally {
        if (mounted) setReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  async function enter(account) {
    await queue.current;
    const data = await loadLibrary(account.id);
    await write("session", account);
    current.current = account;
    latest.current = data;
    setLibrary(data);
    setUser(account);
  }
  async function authenticate({ register, name, email, password }) {
    const id = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id))
      throw Error("Geçerli bir e-posta adresi yaz.");
    if (!password) throw Error("Parolanı yaz.");
    const key = "account/" + id;
    const old = await read(key, null);
    if (register) {
      if (!name.trim()) throw Error("Adını yaz.");
      if (password.length < 8 || bcrypt.truncates(password))
        throw Error(
          "En az 8 karakter ve en fazla 72 bayt uzunluğunda parola kullan.",
        );
      if (old) throw Error("Bu e-posta cihazda kayıtlı. Giriş yapabilirsin.");
      const account = { id, name: name.trim() };
      await write(key, { ...account, hash: await bcrypt.hash(password, 10) });
      await enter(account);
    } else {
      if (!old || !(await bcrypt.compare(password, old.hash)))
        throw Error("E-posta veya parola bu cihazdaki hesapla eşleşmedi.");
      await enter({ id, name: old.name });
    }
  }
  const guest = () => enter({ id: "guest", name: "Misafir" });
  async function logout() {
    await queue.current;
    await storage.removeItem(prefix + "session");
    current.current = null;
    latest.current = blank();
    setLibrary(latest.current);
    setUser(null);
  }
  function change(fn) {
    const owner = current.current;
    if (!owner) return Promise.reject(Error("Önce bir profil aç."));
    const task = queue.current.then(async () => {
      if (current.current?.id !== owner.id) throw Error("Oturum değişti.");
      const next = fn(latest.current);
      // Keep each photo in its own item so a large notebook remains readable on Android.
      const previous = new Set(latest.current.custom.map((r) => r.id));
      const added = next.custom.filter((r) => !previous.has(r.id));
      try {
        for (const recipe of added)
          await write(recipeKey(owner.id, recipe.id), recipe);
        const stored = await read("library/" + owner.id, blank());
        const previousEntries = new Map(
          stored.custom.map((entry) => [
            typeof entry === "string" ? entry : entry.id,
            entry,
          ]),
        );
        await write("library/" + owner.id, {
          ...next,
          custom: next.custom.map((r) => previousEntries.get(r.id) ?? r.id),
        });
      } catch {
        await Promise.allSettled(
          added.map((r) =>
            storage.removeItem(prefix + recipeKey(owner.id, r.id)),
          ),
        );
        throw Error("Kaydedilemedi. Cihazda boş alan olduğunu kontrol et.");
      }
      latest.current = next;
      setLibrary(next);
    });
    queue.current = task.catch(() => {});
    return task;
  }
  const toggle = (field, id) =>
    change((old) => ({
      ...old,
      [field]: old[field].includes(id)
        ? old[field].filter((x) => x !== id)
        : [...old[field], id],
    })).catch((e) => setNotice(e.message));
  const addRecipe = (r) =>
    change((old) => ({
      ...old,
      custom: [r, ...old.custom],
      saved: [r.id, ...old.saved],
    }));
  return (
    <Context.Provider
      value={{
        user,
        library,
        ready,
        notice,
        setNotice,
        authenticate,
        guest,
        logout,
        toggle,
        addRecipe,
        all: [...library.custom, ...discoveryOrder],
      }}
    >
      {children}
    </Context.Provider>
  );
}
