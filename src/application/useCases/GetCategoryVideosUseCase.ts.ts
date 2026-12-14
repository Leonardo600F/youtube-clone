import type { YouTubeVideoDTO } from "../dtos/YouTubeVideoDTO";
import type { InterfaceVideosRepository } from "../repositories/InterfaceVideosRepository";

export class GetCategoryVideosUseCase {
    constructor(private videosRepository: InterfaceVideosRepository) { }

    async execute(categoryId: string): Promise<YouTubeVideoDTO[]> {
        return this.videosRepository.getPopularVideos(categoryId);
    }
}