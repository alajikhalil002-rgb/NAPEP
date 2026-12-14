NAPEP - Firebase Starter Kit

MUHIMMI:
Wannan kayan aikin source ne na fara hada NAPEP da Firebase. Ba APK ba ne, kuma ba a tura shi (deploy) zuwa Firebase ba tukuna.
Kada a yi amfani da shi wajen karbar kudin gaske har sai an deploy Cloud Function da Firestore Rules, an gwada login da tsaro.

ABUBUWAN DA AKA TANADA:
- Firebase Email/Password login
- Admin UID an kulle shi a server rules
- Admin na iya kirkirar memba ta Cloud Function
- Memba zai iya karanta bayanansa da tarihin biyansa kawai
- Admin na iya saka biyan kudi tare da ranar da aka karba da lokacin shigarwa

MATaki na gaba:
1. A bude Firebase Console > Project settings > General > Your apps, a tabbatar da web app config.
2. A tabbatar da Authentication > Sign-in method > Email/Password yana Enabled.
3. A kwamfuta a girka Node.js da Firebase CLI:
   npm install -g firebase-tools
4. A bude terminal a cikin wannan folder, sannan:
   firebase login
   firebase use napep-e73b4
   cd functions
   npm install
   cd ..
   firebase deploy --only functions,firestore:rules
5. Bayan deploy ya yi nasara, a bude web/index.html ta hanyar hosting ko local web server.
6. Kada a tura config ko secret na Admin SDK a cikin browser. Wannan kit din ba ya bukatar service-account key.

NOTE:
- Cloud Functions deployment na iya bukatar Firebase project ya kasance a Blaze billing plan.
- Admin UID da aka saka a wannan kit din shi ne wanda aka bayar a aikin NAPEP.
- Existing document /members/admin ba a share shi ba. Sabon tsarin zai yi amfani da /members/{Auth UID}; Admin document na yanzu zai iya kasancewa a matsayin tsohon record.
- A app, Admin zai kirkiri memba da email da temporary password. A mika wa memba password din ta hanya mai zaman kanta, sannan ya canza shi bayan shiga.
