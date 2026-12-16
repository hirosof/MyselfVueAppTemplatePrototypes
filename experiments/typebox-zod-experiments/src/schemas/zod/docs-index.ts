import * as z from 'zod'

export const DocumentPageItemType = z.object({
  name: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  real_name: z.string().optional(),
  container_type: z.enum(['None', 'Normal', 'Virtual']).optional(),
  get children() {
    return z.array(DocumentPageItemType).optional()
  },
})

export const DocumentPageItemTypeStrict = z.strictObject({
  name: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  real_name: z.string().optional(),
  container_type: z.enum(['None', 'Normal', 'Virtual']).optional(),
  get children() {
    return z.array(DocumentPageItemType).optional()
  },
})

export type DocumentPageItemType = z.infer<typeof DocumentPageItemType>
export type DocumentPageItemTypeStrict = z.infer<typeof DocumentPageItemTypeStrict>
