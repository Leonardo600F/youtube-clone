import type { Post } from "../Post";
import { useComponentContext } from "../../../context/componentContext";

import {
    Container,
    PostBannerContainer,
    PostBanner,
    ChannelImage,
    ChannelName,
    PostTime,
    PostText,
    PostImage,
    ButtonsContainer,
    PrimaryButtonsContainer,
    SecondButtonsContainer,
    LikeButtonContainer,
    LikeViewerContainer,
    DeslikeButtonContainer,
    ShareButtonContainer,
    CommentsButtonContainer,
    OptionsButtonContainer
} from "./secondPosts-style";

export default function SecondPostsComponents({ post }: { post: Post }) {

    const { openMenu } = useComponentContext();

    return (
        <Container openMenu={openMenu}>
            <PostBannerContainer>
                <PostBanner openMenu={openMenu}>

                    <ChannelImage openMenu={openMenu}>{post.icone}
                        <ChannelName>{post.name}</ChannelName>
                        <PostTime>há {post.time} atrás</PostTime>
                    </ChannelImage>

                    <PostText openMenu={openMenu}>{post.text}</PostText>
                    <PostImage openMenu={openMenu} src={post.image} />

                    <ButtonsContainer>

                        <PrimaryButtonsContainer openMenu={openMenu}>
                            <LikeButtonContainer>{post.like}</LikeButtonContainer>
                            <LikeViewerContainer>{post.viewer} {post.count}</LikeViewerContainer>
                            <DeslikeButtonContainer>{post.deslike}</DeslikeButtonContainer>
                        </PrimaryButtonsContainer>

                        <SecondButtonsContainer>
                            <ShareButtonContainer>{post.share}</ShareButtonContainer>
                            <CommentsButtonContainer>{post.comments} {post.numbers}</CommentsButtonContainer>
                            <OptionsButtonContainer>{post.options}</OptionsButtonContainer>
                        </SecondButtonsContainer>

                    </ButtonsContainer>

                </PostBanner>
            </PostBannerContainer>
        </Container>
    );
}