import Comment from '#models/comment'
//import { containsAbuse } from '../utils/profanity.js'
import { containsAbuse } from '../utils/profanity1.js'
//import { containsAbuse } from '../utils/profanity3.js'
export default class CommentService {
  public async createComment(commentText: string) {
    const isAbusive = containsAbuse(commentText)

    const comment = await Comment.create({
      comments: commentText,
      is_abusive: isAbusive,
    })

    return {
      comment,
      isAbusive,
    }
  }

  public async getAllComments() {
    return Comment.query().where('is_abusive', false).orderBy('id', 'desc')
  }
}
