// +page.server.js
import { fail } from '@sveltejs/kit';

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    // Exemple de validation simple
    if (!name || !email || !message) {
      return fail(400, { invalid: true, fields: { name, email, message } });
    }

    // Ici, faire ce que vous voulez : envoyer un email, stocker, etc.

    return { success: true };
  }
};
