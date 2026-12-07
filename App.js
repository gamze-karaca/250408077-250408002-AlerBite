import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity
} from 'react-native';

const yemekler = [
  {
    id: 1,
    ad: 'Ekmek',
    emoji: '🍞',
    malzemeler: 'Buğday unu, su, tuz, maya',
    alerjenler: ['Gluten'],
    tarif: 'Malzemeleri karıştır, hamuru yoğur, mayalandır ve fırında pişir.'
  },
  {
    id: 2,
    ad: 'Pizza',
    emoji: '🍕',
    malzemeler: 'Buğday unu, domates, kaşar peyniri, maya',
    alerjenler: ['Gluten', 'Süt'],
    tarif: 'Hamuru aç, domates sosunu ve peyniri ekle, fırında pişir.'
  },
  {
    id: 3,
    ad: 'Mercimek Çorbası',
    emoji: '🥣',
    malzemeler: 'Mercimek, havuç, soğan, su, tuz',
    alerjenler: [],
    tarif: 'Malzemeleri tencerede kaynat ve blenderdan geçir.'
  },
  {
    id: 4,
    ad: 'Kek',
    emoji: '🍰',
    malzemeler: 'Buğday unu, yumurta, süt, şeker',
    alerjenler: ['Gluten', 'Yumurta', 'Süt'],
    tarif: 'Malzemeleri karıştır, kek kalıbına dök ve fırında pişir.'
  },
  {
    id: 5,
    ad: 'Sütlaç',
    emoji: '🍚',
    malzemeler: 'Süt, pirinç, şeker',
    alerjenler: ['Süt'],
    tarif: 'Pirinci haşla, süt ve şekeri ekleyerek pişir.'
  }
];

export default function App() {
  const [arama, setArama] = useState('');
  const [alerjiler, setAlerjiler] = useState([]);
  const [seciliYemek, setSeciliYemek] = useState(null);

  const alerjiSec = (alerji) => {
    setAlerjiler((onceki) =>
      onceki.includes(alerji)
        ? onceki.filter((a) => a !== alerji)
        : [...onceki, alerji]
    );
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.baslik}>
        🌿 AlerjenYemek
      </Text>

      <Text style={styles.altBaslik}>
        Tarifleri keşfet, alerjenleri öğren.
      </Text>

      <TextInput
        style={styles.arama}
        placeholder="🔍 Yemek ara..."
        placeholderTextColor="#777"
        value={arama}
        onChangeText={setArama}
      />

      <Text style={styles.bolum}>
        Alerjenlerim
      </Text>

      <View style={styles.alerjiAlan}>
        {['Gluten', 'Süt', 'Yumurta', 'Fındık', 'Soya',
          'Susam', 'Yer fıstığı'].map((alerji) => (
          <TouchableOpacity
            key={alerji}
            onPress={() => alerjiSec(alerji)}
            style={[
              styles.alerjiButon,
              alerjiler.includes(alerji) && styles.secili
            ]}
          >
            <Text style={{
              color: alerjiler.includes(alerji)
                ? 'white' : '#285943'
            }}>
              {alerji}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.bolum}>
        Yemek Tarifleri
      </Text>

      {yemekler
        .filter((yemek) =>
          yemek.ad.toLocaleLowerCase('tr').includes(
            arama.toLocaleLowerCase('tr')
          )
        )
        .map((yemek) => {

          const riskli = yemek.alerjenler.some(
            (alerji) => alerjiler.includes(alerji)
          );

          return (
            <TouchableOpacity
              key={yemek.id}
              style={styles.kart}
              onPress={() =>
                setSeciliYemek(
                  seciliYemek === yemek.id
                    ? null : yemek.id
                )
              }
            >

              <Text style={styles.emoji}>
                {yemek.emoji}
              </Text>

              <Text style={styles.yemekAdi}>
                {yemek.ad}
              </Text>

              <Text style={{
                color: riskli ? '#C0392B' : '#526458',
                marginTop: 8
              }}>
                {riskli
                  ? '⚠ Seçtiğiniz alerjeni içeriyor!'
                  : 'Seçili alerjenlerle eşleşme yok'}
              </Text>

              <Text style={styles.bilgi}>
                Alerjenler: {
                  yemek.alerjenler.length
                    ? yemek.alerjenler.join(', ')
                    : 'Örnek tarifte belirtilmemiş'
                }
              </Text>

              {seciliYemek === yemek.id && (
                <View>
                  <Text style={styles.detayBaslik}>
                    Malzemeler
                  </Text>
                  <Text>{yemek.malzemeler}</Text>

                  <Text style={styles.detayBaslik}>
                    Hazırlanışı
                  </Text>
                  <Text>{yemek.tarif}</Text>
                </View>
              )}

            </TouchableOpacity>
          );
        })}

      <Text style={styles.not}>
        Bilgiler örnek tariflere aittir.
        Ürün etiketlerini ve çapraz bulaşma
        ihtimalini mutlaka kontrol ediniz.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5EC',
    padding: 20,
    paddingTop: 65
  },
  baslik: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#285943'
  },
  altBaslik: {
    fontSize: 14,
    color: '#66776B',
    marginTop: 8,
    marginBottom: 20
  },
  arama: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 15,
    marginBottom: 20
  },
  bolum: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#285943',
    marginVertical: 15
  },
  alerjiAlan: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  alerjiButon: {
    backgroundColor: '#E1ECD9',
    padding: 12,
    borderRadius: 20,
    margin: 4
  },
  secili: {
    backgroundColor: '#285943'
  },
  kart: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 3
  },
  emoji: {
    fontSize: 45
  },
  yemekAdi: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#285943'
  },
  bilgi: {
    color: '#777',
    marginTop: 8
  },
  detayBaslik: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 6
  },
  not: {
    fontSize: 12,
    color: '#666',
    marginBottom: 50
  }
});