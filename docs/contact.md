---
aside: false
---

# Contact

This form is front-end only — it doesn't send anywhere, just demonstrates client-side handling.

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const status = ref('')

function submit() {
  status.value = `Thanks, ${name.value}! (This is a demo — no message was actually sent.)`
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<form class="contact-form" @submit.prevent="submit">
  <div>
    <label for="name">Name</label>
    <input type="text" id="name" v-model="name" required>
  </div>
  <div>
    <label for="email">Email</label>
    <input type="email" id="email" v-model="email" required>
  </div>
  <div>
    <label for="message">Message</label>
    <textarea id="message" v-model="message" rows="5" required></textarea>
  </div>
  <button type="submit">Send</button>
  <div class="form-status">{{ status }}</div>
</form>

<style scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 28rem;
  margin-top: 1.5rem;
}
.contact-form label {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.35rem;
  display: block;
}
.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 0.95rem;
}
.contact-form button {
  align-self: flex-start;
  padding: 0.65rem 1.5rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(90deg, var(--vp-c-brand-1), var(--vp-c-brand-2));
  color: #0f1117;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.95rem;
}
.contact-form button:hover { opacity: 0.9; }
.form-status { font-size: 0.9rem; color: var(--vp-c-brand-1); min-height: 1.2em; }
</style>
