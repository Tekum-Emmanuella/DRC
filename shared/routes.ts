import { z } from 'zod';
import { 
  insertUserSchema, 
  users,
  insertCivicContentSchema,
  civicContent,
  insertReportSchema,
  reports,
  insertJobSchema,
  jobs,
  insertHealthFacilitySchema,
  healthFacilities,
  insertProductSchema,
  products
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  // === AUTH & USER ===
  users: {
    me: {
      method: 'GET' as const,
      path: '/api/user',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.null(),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/users/:id',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },

  // === INFO-HUB ===
  civic: {
    list: {
      method: 'GET' as const,
      path: '/api/civic-content',
      input: z.object({ category: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof civicContent.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/civic-content/:id',
      responses: {
        200: z.custom<typeof civicContent.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    }
  },

  // === REPORTS ===
  reports: {
    create: {
      method: 'POST' as const,
      path: '/api/reports',
      input: insertReportSchema,
      responses: {
        201: z.custom<typeof reports.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/reports',
      responses: {
        200: z.array(z.custom<typeof reports.$inferSelect>()),
      },
    }
  },

  // === JOBS & GIGS ===
  jobs: {
    list: {
      method: 'GET' as const,
      path: '/api/jobs',
      input: z.object({ type: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof jobs.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/jobs',
      input: insertJobSchema,
      responses: {
        201: z.custom<typeof jobs.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  },

  // === HEALTH CONNECT ===
  health: {
    list: {
      method: 'GET' as const,
      path: '/api/health-facilities',
      input: z.object({ district: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof healthFacilities.$inferSelect>()),
      },
    }
  },

  // === E-COMMERCE ===
  products: {
    list: {
      method: 'GET' as const,
      path: '/api/products',
      input: z.object({ category: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof products.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/products',
      input: insertProductSchema,
      responses: {
        201: z.custom<typeof products.$inferSelect>(),
        400: errorSchemas.validation,
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
