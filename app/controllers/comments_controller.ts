import type { HttpContext } from '@adonisjs/core/http'
import { createCommentValidator } from '../validators/comment.js'
import CommentService from '#services/comment_service'

export default class CommentsController {
  private commentService = new CommentService()

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createCommentValidator)
    try {
      const comment = await this.commentService.create(payload)
      return response.status(201).json({ success: true, data: comment })
    } catch (error) {
      return response.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

  async index({ response }: HttpContext) {
    const comments = await this.commentService.all()

    return response.status(200).json({
      success: true,
      message: 'Comments fetched successfully',
      data: comments,
    })
  }
}
