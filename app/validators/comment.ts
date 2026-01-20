import vine from '@vinejs/vine'

export const createCommentValidator = vine.compile(
  vine.object({
    comments: vine.string(),
    is_abusive: vine.boolean().optional(),
  })
)
