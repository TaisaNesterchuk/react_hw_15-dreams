import db from '../app/firebase-config.js'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore/lite'

class DbOperations {
  constructor(name) {
    this.collectionRef = collection(db, name)
  }

  async getAll() {
    const snapshot = await getDocs(this.collectionRef)
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    return data
  }

  async getById(id) {
    const snap = await getDoc(doc(this.collectionRef, id))
    return { id: snap.id, ...snap.data() }
  }

  async add(data) {
    await addDoc(this.collectionRef, data)
    return true
  }
  async update(id, data) {
    await updateDoc(doc(this.collectionRef, id), data)
    return true
  }
  async delete(id) {
    await deleteDoc(doc(this.collectionRef, id))
    return true
  }
}

export default DbOperations
