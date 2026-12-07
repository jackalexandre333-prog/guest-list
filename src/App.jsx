import { useState, useEffect } from "react";
import { fetchGuests, fetchGuest } from "./api";
import GuestList from "./GuestList";
import GuestDetails from "./GuestDetails";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuestId, setSelectedGuestId] = useState(null);
  const [selectedGuest, setSelectedGuest] = useState(null);

  // Fetch all guests
  useEffect(() => {
    async function loadGuests() {
      try {
        const data = await fetchGuests();
        setGuests(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadGuests();
  }, []);

  // Fetch individual guest details
  useEffect(() => {
    if (selectedGuestId === null) {
      setSelectedGuest(null);
      return;
    }

    let ignore = false;

    async function loadGuest() {
      try {
        const data = await fetchGuest(selectedGuestId);

        if (!ignore) {
          setSelectedGuest(data);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadGuest();

    return () => {
      ignore = true;
    };
  }, [selectedGuestId]);

  return (
    <main>
      {selectedGuestId !== null ? (
        selectedGuest?.id === selectedGuestId ? (
          <GuestDetails
            guest={selectedGuest}
            setSelectedGuestId={setSelectedGuestId}
          />
        ) : (
          <section>
            <p>Loading guest details...</p>
            <button onClick={() => setSelectedGuestId(null)}>Back</button>
          </section>
        )
      ) : (
        <GuestList guests={guests} setSelectedGuestId={setSelectedGuestId} />
      )}
    </main>
  );
}
