import { Component, inject } from '@angular/core';
import { InquiryModalService } from '../../../../shared/components/inquiry-modal/inquiry-modal.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  private readonly inquiryModal = inject(InquiryModalService);

  protected readonly services = [
    {
      title: 'Odontología general',
      desc: 'Prevención, evaluación y cuidados cotidianos para proteger tu salud oral.',
      icon: '✳',
      treatments: [
        'Prevención y mantención',
        'Restauraciones dentales',
        'Orientación ante fracturas dentales',
        'Cuidados después de una extracción',
        'Consejos de higiene y cepillado',
      ],
    },
    {
      title: 'Ortodoncia',
      desc: 'Alternativas para alinear los dientes y acompañar el desarrollo de la mordida.',
      icon: '⌁',
      treatments: [
        'Ortodoncia para niños y adultos',
        'Ortodoncia interceptiva',
        'Brackets metálicos y estéticos',
        'Retiro de brackets',
        'Ortopedia dentomaxilar',
        'Evaluación de tipos de mordida',
      ],
    },
    {
      title: 'Periodoncia',
      desc: 'Prevención y tratamiento de las enfermedades de las encías.',
      icon: '❋',
      treatments: [
        'Tratamiento de gingivitis y periodontitis',
        'Cirugía periodontal',
        'Prevención y mantención periodontal',
      ],
    },
    {
      title: 'Cirugía maxilofacial',
      desc: 'Evaluación y procedimientos quirúrgicos de la región oral y maxilofacial.',
      icon: '◌',
      treatments: [
        'Cirugía de terceros molares',
        'Quistes y tumores maxilares',
        'Frenectomías',
        'Fenestraciones dentales',
      ],
    },
    {
      title: 'Estética y rehabilitación',
      desc: 'Tratamientos para realzar la sonrisa y recuperar su función.',
      icon: '✧',
      treatments: [
        'Diseño de sonrisa',
        'Blanqueamiento dental',
        'Rehabilitación y restauraciones',
        'Estética dental',
        'Bótox facial',
      ],
    },
    {
      title: 'Endodoncia',
      desc: 'Atención especializada para el tratamiento de los conductos dentales.',
      icon: '⌖',
      treatments: ['Evaluación endodóntica', 'Tratamiento de conductos'],
    },
    {
      title: 'Implantología',
      desc: 'Alternativas para recuperar la función y estética de tu sonrisa.',
      icon: '◉',
      treatments: ['Evaluación de alternativas de rehabilitación con implantes'],
    },
    {
      title: 'Sensibilidad dental',
      desc: 'Opciones de tratamiento para aliviar las molestias por sensibilidad.',
      icon: '☼',
      treatments: ['Terapia desensibilizante con luz roja'],
    },
  ];

  protected readonly team = [
    {
      name: 'Dra. Claudia Zúñiga R.',
      role: 'Ortodoncista',
      image: '/team/claudia-zuniga-card.png',
      seoDescription:
        'La Dra. Claudia Zúñiga es ortodoncista y atiende a niños y adultos con ortodoncia, ortodoncia interceptiva, brackets metálicos y estéticos y ortopedia dentomaxilar.',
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

  protected openInquiryModal(): void {
    this.inquiryModal.open();
  }
}
