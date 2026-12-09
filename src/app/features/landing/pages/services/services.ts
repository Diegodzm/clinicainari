import { Component, inject } from '@angular/core';
import { InquiryModalService } from '../../../../shared/components/inquiry-modal/inquiry-modal.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
})
export class Services {
  private readonly inquiryModal = inject(InquiryModalService);

  protected readonly services = [
    {
      title: 'Odontología general y prevención',
      desc: 'Prevención, evaluación y cuidados cotidianos para proteger tu salud oral.',
      icon: 'tooth',
      treatments: [
        'Prevención y mantención',
        'Restauraciones dentales',
        'Orientación ante fracturas dentales',
        'Cuidados después de una extracción',
        'Consejos de higiene y cepillado',
      ],
    },
    {
      title: 'Ortodoncia para niños y adultos',
      desc: 'Alternativas para alinear los dientes y acompañar el desarrollo de la mordida.',
      icon: 'braces',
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
      title: 'Periodoncia y cuidado de encías',
      desc: 'Prevención y tratamiento de las enfermedades de las encías.',
      icon: 'gums',
      treatments: [
        'Tratamiento de gingivitis y periodontitis',
        'Cirugía periodontal',
        'Prevención y mantención periodontal',
      ],
    },
    {
      title: 'Cirugía maxilofacial y terceros molares',
      desc: 'Evaluación y procedimientos quirúrgicos de la región oral y maxilofacial.',
      icon: 'health',
      treatments: [
        'Cirugía de terceros molares',
        'Quistes y tumores maxilares',
        'Frenectomías',
        'Fenestraciones dentales',
      ],
    },
    {
      title: 'Estética dental y rehabilitación',
      desc: 'Tratamientos para realzar la sonrisa y recuperar su función.',
      icon: 'smile',
      treatments: [
        'Diseño de sonrisa',
        'Blanqueamiento dental',
        'Rehabilitación y restauraciones',
        'Estética dental',
        'Bótox facial',
      ],
    },
    {
      title: 'Endodoncia y tratamiento de conductos',
      desc: 'Atención especializada para el tratamiento de los conductos dentales.',
      icon: 'canal',
      treatments: ['Evaluación endodóntica', 'Tratamiento de conductos'],
    },
  ];

  protected openInquiryModal(): void {
    this.inquiryModal.open();
  }
}
