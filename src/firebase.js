import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Same Firebase project as the CESA mobile app
const firebaseConfig = {
  apiKey: 'AIzaSyBCZXYLbSHNkgh2Vcthk-s8iBf7eLvRBbg',
  authDomain: 'cesa-263be.firebaseapp.com',
  projectId: 'cesa-263be',
  storageBucket: 'cesa-263be.firebasestorage.app',
  messagingSenderId: '816260144076',
  appId: '1:816260144076:web:eb4d72f666b547bb861b69',
  measurementId: 'G-K1FR44M21T',
}

const app = initializeApp(firebaseConfig)
export const db  = getFirestore(app)
export const storage = getStorage(app)
