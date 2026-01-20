import Comment from '#models/comment'
import AbuseFilterService from '#services/abuse_filter_service'

export default class CommentService {
  private abuseFilter = new AbuseFilterService()

  async create(payload: { comments: string }) {
    // const isAbusive = this.abuseFilter.isAbusive(payload.comments)

    // if (isAbusive) {
    //   throw new Error('Abusive comments are not allowed')
    // }
    const cleaned = this.abuseFilter.cleanText(payload.comments)
    return Comment.create({
      comments: cleaned,
      is_abusive: true,
    })
  }

  async all() {
    return Comment.all()
  }
}
