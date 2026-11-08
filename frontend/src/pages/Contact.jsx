function Contact() {
  const submit = e => {
    e.preventDefault();
    alert("Demo message submitted!");
  };

  return (
    <div className="container py-5">
      <h2>Contact Us</h2>

      <form className="checkout-form" onSubmit={submit}>
        <input className="form-control mb-3" placeholder="Your Name" required/>
        <input className="form-control mb-3" type="email" placeholder="Email Address" required/>
        <textarea className="form-control mb-3" placeholder="Your Message" required/>

        <button className="btn btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;