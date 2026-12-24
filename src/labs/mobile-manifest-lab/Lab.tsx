import { DatasetLab, type Artefact } from '../../components/DatasetLab';

const ARTEFACTS: Artefact[] = [
  { name: "AndroidManifest.xml", title: {"fr":"Manifeste (extrait)","en":"Manifest (excerpt)"}, text: "<manifest package=\"test.exemple.frais\">\n  <uses-permission android:name=\"android.permission.INTERNET\"/>\n  <uses-permission android:name=\"android.permission.CAMERA\"/>\n  <uses-permission android:name=\"android.permission.READ_CONTACTS\"/>\n  <application android:debuggable=\"true\"\n               android:allowBackup=\"true\"\n               android:networkSecurityConfig=\"@xml/network_security_config\">\n    <activity android:name=\".MainActivity\" android:exported=\"true\"/>\n    <activity android:name=\".ApproveExpenseActivity\" android:exported=\"true\"/>\n    <provider android:name=\".ReceiptsProvider\"\n              android:authorities=\"test.exemple.frais.recus\"\n              android:exported=\"false\"/>\n  </application>\n</manifest>" },
  { name: "network_security_config.xml", title: {"fr":"Configuration réseau","en":"Network configuration"}, text: "<network-security-config>\n  <base-config cleartextTrafficPermitted=\"true\">\n    <trust-anchors>\n      <certificates src=\"system\"/>\n      <certificates src=\"user\"/>\n    </trust-anchors>\n  </base-config>\n</network-security-config>" },
  { name: "logcat.txt", title: {"fr":"Journal de la version candidate","en":"Log of the release candidate"}, text: "10:02:11 D/Auth: login ok user=m.roy@exemple.test\n10:02:11 D/Auth: refresh_token=EXEMPLE-9f3c-NE-PAS-REUTILISER\n10:02:14 D/Net: POST http://api.exemple.test/v1/frais\n10:02:14 D/Net: status=200" },
];

export default function Lab() {
  return <DatasetLab artefacts={ARTEFACTS} />;
}
