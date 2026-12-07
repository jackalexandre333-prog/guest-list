export default function GuestDetails({ guest, setSelectedGuestId }) {
  return (
    <section>
      <h1>{guest.name}</h1>

      <p>Email: {guest.email}</p>
      <p>Phone: {guest.phone}</p>
      <p>Bio: {guest.bio}</p>
      <p>Job: {guest.job}</p>

      <button onClick={() => setSelectedGuestId(null)}>Back</button>
    </section>
  );
}
