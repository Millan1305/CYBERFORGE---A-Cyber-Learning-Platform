import emailjs from "@emailjs/browser";

export const sendContactEmails = async (formRef, setStatus, setLoading, setFormData) => {
  setLoading(true);
  try {
    const result = await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    console.log(result);
    setStatus("✅ Our team will contact you soon!");
    setFormData({ name: "", email: "", message: "" });
  } catch (error) {
    console.error(error);
    setStatus("❌ Failed to send message");
  }
  setLoading(false);
};