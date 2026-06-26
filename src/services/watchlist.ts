import {
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  doc,
  serverTimestamp,
} from "firebase/firestore"
import { db } from "./firebase"
import { WatchlistItem } from "@/types"

export async function getWatchlist(uid: string): Promise<WatchlistItem[]> {
  const q = query(collection(db, "watchlist"), where("uid", "==", uid))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as WatchlistItem))
}

export async function addToWatchlist(uid: string, symbol: string): Promise<void> {
  await addDoc(collection(db, "watchlist"), {
    uid,
    symbol,
    addedAt: new Date().toISOString(),
    createdAt: serverTimestamp(),
  })
}
//Creates a new document in the watchlist collection
//uid is stored with each item so we know who owns it.
//addedAt is a readable date string — useful for displaying "added on" in the UI.
//serverTimestamp() firebase timestap set by server not client

export async function removeFromWatchlist(id: string): Promise<void> {
  await deleteDoc(doc(db, "watchlist", id))
}

//removes a document from the watchlist collection by its id.