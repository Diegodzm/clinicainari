import { buildWhatsAppUrl } from './inquiry-modal';

describe('buildWhatsAppUrl', () => {
  it('creates a clinic WhatsApp message for a consultation', () => {
    const url = new URL(buildWhatsAppUrl('Ana Pérez', 'Consulta'));

    expect(url.origin + url.pathname).toBe('https://wa.me/56948890439');
    expect(url.searchParams.get('text')).toBe(
      'Hola, mi nombre es Ana Pérez. Vi su página web y quisiera hacer una consulta.',
    );
  });

  it('includes the selected procedure when scheduling an appointment', () => {
    const url = new URL(buildWhatsAppUrl('Ana Pérez', 'Agendamiento', 'Diseño de sonrisa'));

    expect(url.searchParams.get('text')).toBe(
      'Hola, mi nombre es Ana Pérez. Vi su página web y quisiera agendar una hora para Diseño de sonrisa.',
    );
  });
});
