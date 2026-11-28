import type { LessonMediaConfig } from '../types/curriculum';

export interface MaterialAssetConfig {
  downloadUrl: string;
  fileLabel?: string;
  reviewedForRelease: boolean;
}

export interface AppConfig {
  productName: string;
  productSubtitle: string;
  scheduleLengthDays: number;
  support: {
    configured: boolean;
    channelName: string;
    contactValue: string;
    contactHref: string;
    instructions: string;
  };
  authIntegration: {
    configured: boolean;
    providerLabel: string;
    statusNote: string;
  };
  legalLinks: {
    termsUrl: string;
    privacyUrl: string;
  };
  accessPolicy: {
    summary: string;
  };
  lessonMedia: Record<number, LessonMediaConfig>;
  materialAssets: Record<string, MaterialAssetConfig>;
}

/**
 * CONFIGURAÇÃO CENTRALIZADA DO EDITOR
 *
 * Para publicar conteúdos reais em produção:
 * 1. Preencha `videoUrl`, `posterUrl`, `captionsUrl` e `videoDurationLabel` apenas com mídias autorizadas.
 * 2. Altere `reviewedForRelease` para `true` somente após revisão por profissional habilitado.
 * 3. Configure `support`, `authIntegration` e `legalLinks` com seus canais reais.
 */
export const appConfig: AppConfig = {
  productName: 'Programa de Prática e Confiança',
  productSubtitle: 'Educação em bem-estar, percepção corporal e comunicação para homens adultos',
  scheduleLengthDays: 21,

  support: {
    configured: false,
    channelName: '',
    contactValue: '',
    contactHref: '',
    instructions: '',
  },

  authIntegration: {
    configured: false,
    providerLabel: 'Integração de acesso não configurada',
    statusNote:
      'Este protótipo armazena o progresso apenas no navegador. Em produção, a liberação de conteúdo pago exige autenticação e autorização reais no servidor.',
  },

  legalLinks: {
    termsUrl: '',
    privacyUrl: '',
  },

  accessPolicy: {
    summary:
      'A duração do acesso depende da política comercial e da hospedagem contratada. Este protótipo local não garante acesso vitalício nem sincronização entre aparelhos.',
  },

  lessonMedia: {
    1: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Leitura introdutória pronta; videoaula opcional pendente.',
    },
    2: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Ilustração anatômica esquemática incluída; revisar com profissional habilitado se houver versão clínica detalhada.',
    },
    3: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Prática respiratória suave. Requer revisão qualificada caso seja adicionada demonstração em vídeo.',
    },
    4: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Conteúdo educativo sobre relaxamento pélvico; demonstração prática requer revisão qualificada antes da publicação.',
    },
    5: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Requer revisão de fisioterapeuta pélvico ou médico antes de liberar demonstração prática.',
    },
    6: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Aula de organização de ambiente; vídeo opcional não inserido.',
    },
    7: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Revisão semanal educativa.',
    },
    8: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Retomada de respiração e percepção; vídeo prático requer revisão qualificada.',
    },
    9: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Espaço reservado para aula prática guiada. Requer revisão profissional qualificada antes da liberação.',
    },
    10: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Consciência de esforço excessivo; demonstração prática requer revisão qualificada.',
    },
    11: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Aula educativa sobre manejo de preocupação.',
    },
    12: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Aula educativa sobre comunicação respeitosa.',
    },
    13: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Gestão de tempo de estudo.',
    },
    14: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Revisão da segunda semana.',
    },
    15: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Educação sobre intimidade sem metas rígidas.',
    },
    16: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Comunicação de pausas e limites.',
    },
    17: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Orientação sobre sinais de alerta; revisar texto com profissional de saúde.',
    },
    18: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Constância sem culpa.',
    },
    19: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Seleção de aulas para revisão.',
    },
    20: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: true,
      reviewedForRelease: false,
      reviewNote: 'Planejamento de continuidade sem escalonamento automático de intensidade.',
    },
    21: {
      videoUrl: '',
      posterUrl: '',
      captionsUrl: '',
      hasPracticalDemonstration: false,
      reviewedForRelease: false,
      reviewNote: 'Encerramento e próximos passos.',
    },
  },

  materialAssets: {
    alimentacao: {
      downloadUrl: '',
      fileLabel: 'Guia de alimentação (versão para leitura offline)',
      reviewedForRelease: false,
    },
    tranquilidade: {
      downloadUrl: '',
      fileLabel: 'Protocolo de tranquilidade (resumo prático)',
      reviewedForRelease: false,
    },
    'modo-noite': {
      downloadUrl: '',
      fileLabel: 'Checklist Modo Noite',
      reviewedForRelease: false,
    },
    continuidade: {
      downloadUrl: '',
      fileLabel: 'Guia de continuidade',
      reviewedForRelease: false,
    },
  },
};
