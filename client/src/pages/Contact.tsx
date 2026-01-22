const Contact = () => {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

      <form className="space-y-4">
        <input className="w-full border p-2" placeholder="Name" />
        <input className="w-full border p-2" placeholder="Email" />
        <textarea className="w-full border p-2" placeholder="Message" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
