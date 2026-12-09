import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  templateUrl: './team.html',
})
export class Team {
  protected readonly team = [
    {
      name: 'Dra. Claudia Zúñiga R.',
      role: 'Ortodoncista',
      image: '/team/claudia-zuniga-card.png',
      seoDescription:
        'La Dra. Claudia Zúñiga R. es ortodoncista y atiende a niños y adultos con ortodoncia, ortodoncia interceptiva, brackets metálicos y estéticos y ortopedia dentomaxilar.',
      focus: [
        'Ortodoncia en niños y adultos',
        'Ortodoncia interceptiva',
        'Brackets metálicos y estéticos',
        'Ortopedia dentomaxilar',
      ],
    },
    {
      name: 'Dra. Marta Arriagada',
      role: 'Odontóloga general',
      image: '/team/marta-arriagada-card.png',
      seoDescription:
        'La Dra. Marta Arriagada es odontóloga general y ofrece estética dental, rehabilitación y diseños de sonrisa.',
      focus: ['Estética dental y rehabilitación', 'Diseños de sonrisa'],
      credentials:
        'Diplomado en urgencias y trastornos temporomandibulares. Cursando Medicina China (Acupuntura).',
    },
    {
      name: 'Dra. Bernardita Riadi',
      role: 'Periodoncista',
      image: '/team/bernardita-riadi-card.png',
      seoDescription:
        'La Dra. Bernardita Riadi es periodoncista y realiza tratamiento de encías y periodontitis, cirugía periodontal y prevención y mantención periodontal.',
      focus: [
        'Tratamiento de encías y periodontitis',
        'Cirugía periodontal',
        'Prevención y mantención periodontal',
      ],
    },
    {
      name: 'Dra. Camila Díaz',
      role: 'Odontóloga general',
      image: '/team/camila-diaz-card.png',
      seoDescription:
        'La Dra. Camila Díaz es odontóloga general y ofrece odontología general, estética dental, diseños de sonrisa y bótox facial.',
      focus: ['Odontología general', 'Estética dental', 'Diseños de sonrisa', 'Bótox facial'],
    },
    {
      name: 'Dra. Roxana Vásquez Q.',
      role: 'Cirujana maxilofacial',
      image: '/team/roxana-vasquez-card.png',
      seoDescription:
        'La Dra. Roxana Vásquez Q. es cirujana maxilofacial y realiza cirugía de terceros molares, cirugía de quistes y tumores maxilares, frenectomías y fenestraciones.',
      focus: [
        'Cirugía de terceros molares',
        'Cirugía de quistes y tumores maxilares',
        'Frenectomías',
        'Fenestraciones',
      ],
      credentials: 'Cursando Magíster en Educación Superior en Ciencias de la Salud.',
    },
  ];
}
