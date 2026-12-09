import { buildWhatsAppUrl } from './inquiry-modal';

describe('buildWhatsAppUrl', () => {
  it('creates a clinic WhatsApp message with the visitor details and request type', () => {
    const url = new URL(buildWhatsAppUrl('Ana Pérez', 'Agendamiento'));

    expect(url.origin + url.pathname).toBe('https://wa.me/56948890439');
    expect(url.searchParams.get('text')).toBe(
      'Hola, mi nombre es Ana Pérez. Vi la Clínica Inari desde su página web y me interesa realizar esta solicitud: Agendamiento.',
    );
  });
});
