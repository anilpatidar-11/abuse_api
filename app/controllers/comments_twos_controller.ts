import type { HttpContext } from '@adonisjs/core/http'
import CommentService from '../services/comments_two_service.js'
import { createCommentValidator } from '#validators/comment'

export default class CommentsController {
  private service = new CommentService()

  public async store({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(createCommentValidator)

      const { comment, isAbusive } = await this.service.createComment(payload.comments)

      if (isAbusive) {
        return response.status(201).json({
          success: true,
          message: 'Comment saved but contains abusive words',
          data: comment,
        })
      }

      return response.status(201).json({
        success: true,
        message: 'Comment added successfully',
        data: comment,
      })
    } catch (error) {
      return response.status(500).json({
        success: false,
        message: 'Something went wrong',
      })
    }
  }

  public async index({ response }: HttpContext) {
    try {
      const comments = await this.service.getAllComments()

      return response.ok({
        success: true,
        data: comments,
      })
    } catch (error) {
      return response.status(500).json({
        success: false,
        message: 'Something went wrong',
      })
    }
  }
}
