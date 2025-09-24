import { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, onSnapshot, addDoc } from 'firebase/firestore';

export const useClients = (userId) => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userId) return;

    const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
    const q = collection(db, clientCollectionPath);

    const unsubscribe = onSnapshot(q, 
      (querySnapshot) => {
        const clientsList = [];
        querySnapshot.forEach((doc) => {
          clientsList.push({ id: doc.id, ...doc.data() });
        });
        setClients(clientsList);
        setLoading(false);
        setError('');
      },
      (err) => {
        console.error("Error fetching clients: ", err);
        setError('Erro ao carregar clientes');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [userId]);

  const addClient = async (clientData) => {
    try {
      const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
      await addDoc(collection(db, clientCollectionPath), {
        ...clientData,
        createdAt: new Date(),
      });
      return true;
    } catch (err) {
      console.error("Error adding client: ", err);
      throw new Error('Erro ao adicionar cliente');
    }
  };

  return { clients, loading, error, addClient };
};