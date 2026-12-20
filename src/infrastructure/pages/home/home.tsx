import moment from "moment";
import "moment/locale/pt-br.js";
import { Container, MainContainer } from './home-style';
import { useState, useEffect, useMemo } from "react";
import { useComponentContext } from "../../../context/componentContext";
import { useCategoryContext } from "../../../context/searchCategories";
import type { YouTubeVideoDTO } from "../../../application/dtos/YouTubeVideoDTO";
import { getCategoryVideosUseCase } from "../../../application/useCases";
import Menu from "../../../components/menu/menu";
import ResponsiveMenu from "../../../components/responsiveMenu/responsiveMenu";
import Categories from "../categories/categories";
import VideosCardsComponent from "../../../components/VideosCardsComponents/videosCardsComponent";
import ShortsHome from "../shortsHome/shortsHome";
import PostsHome from "../PostsHome/postsHome";

moment.locale("pt-br");

export default function Home() {

    const { openMenu } = useComponentContext();
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const [videos, setVideos] = useState<YouTubeVideoDTO[]>([]);
    const { categoryId } = useCategoryContext()

    useEffect(() => {
        async function load() {
            try {
                const videos = await getCategoryVideosUseCase.execute(categoryId);
                setVideos(videos);
            } catch (error) { console.log(error); }
        }

        load();
    }, [categoryId]);

    function formatViewCount(viewCount: number): string {
        if (viewCount >= 1000000) {
            return `${(viewCount / 1000000).toLocaleString("pt-BR", {
                maximumFractionDigits: 1
            })} mi de visualizações`;
        } else if (viewCount >= 1000) {
            return `${(viewCount / 1000).toLocaleString("pt-BR", {
                maximumFractionDigits: 1
            })} mil visualizações`;
        } else {
            return `${viewCount} visualizações`;
        }
    }

    function getPublishedTime(publishedAt: string): string {
        const publishedTime = moment(publishedAt);

        if (!publishedTime.isValid()) {
            return "data desconhecida";
        }

        const now = moment();

        if (publishedTime.isAfter(now)) {
            return publishedTime.fromNow();
        }

        if (now.diff(publishedTime, "days") === 0) {
            return "hoje";
        }

        return publishedTime.fromNow();
    }


    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const ResponsiveMenuApplication = windowWidth >= 1313
        ? <Menu />
        : <ResponsiveMenu />

    return (
        <>
            {ResponsiveMenuApplication}
            <MainContainer openMenu={openMenu}>
                <Categories />
                <Container openMenu={openMenu}>
                    {videos.map((video) => (
                        <VideosCardsComponent
                            title={video.snippet.title}
                            thumbnail={video.snippet.thumbnails.maxres?.url ?? video.snippet.thumbnails.high?.url ?? ""}
                            channelImage={video.snippet.channelTitle.charAt(0).toUpperCase()}
                            channelName={video.snippet.channelTitle}
                            details={`${formatViewCount(Number(video.statistics.viewCount))} - ${getPublishedTime(video.snippet.publishedAt)}`}
                            key={video.id}
                        />
                    ))}
                </Container>

                <ShortsHome />
                <PostsHome />

            </MainContainer>
        </>
    )
}