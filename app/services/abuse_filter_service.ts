import { Filter } from 'bad-words'

export default class AbuseFilterService {
  private filter: Filter

  constructor() {
    this.filter = new Filter()

    this.filter.addWords('chadarmod', 'gali2')
  }

  isAbusive(text: string): boolean {
    return this.filter.isProfane(text)
  }

  cleanText(text: string): string {
    return this.filter.clean(text)
  }
}
