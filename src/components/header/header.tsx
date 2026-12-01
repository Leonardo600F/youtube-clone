import { useRef, useState, useEffect } from "react";
import { useComponentContext } from "../../context/componentContext";

import ReactDOM from "react-dom";

import {
    Container,
    LogoContainer,
    LinkLogo,
    Logo,
    MenuButtonContainer,
    CreateVideoButtonContainer,
    ButtonIcon,
    DropDownMenuButtonIcon,
    PlusIconContainer,
    NotificationIconContainer,
    ProfileImageContainer,
    DropDownMenuProfileImageContainer,
    HiddenIcon,
    ResponsiveSearchButton,
    ResponsiveSearchGeneralContainer,
    ResponsiveSearchContainer,
    ResponsiveSearchInputContainer,
    ResponsiveSecondSearchButton,
    ResponsiveBackButton,
    SearchContainer,
    SearchInputContainer,
    SearchInput,
    SearchButton,
    BackButton,
    KeyboardContainer,
    ClearButton,
    CloseImg,
    MicButton,
    HeaderButton,
    LoginContainer,
    SpanButton,
    LoginButtonIcon,
    DropDownMenu,
    DropDownMenuContent,
    UserInfoContainer,
    UserName,
    UserNickname
} from "./header-style";

import { ComponentContext } from "../../context/componentContext";
import { useCategoryContext } from "../../context/searchCategories";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/userContext";
import { useSearchContext } from "../../context/searchContext";

import YouTubeLogoIcon from "../../assets/icon-youtube-logo.png";
import SearchIcon from "../../assets/icon-search.png";
import ResponsiveSearchIcon from "../../assets/icon-responsive-search.png";
import MenuIcon from "../../assets/icon-menu.png";
import CloseIcon from "../../assets/icon-close.png";
import MicIcon from "../../assets/icon-mic.png";
import LeftArrowIcon from '../../assets/icon-left-arrow-responsive.png';
import ResponsiveMicIcon from "../../assets/icon-responsive-mic.png";
import PlusIcon from "../../assets/icon-plus.png";
import NotificationIcon from "../../assets/icon-notification.png";
import LoginIcon from "../../assets/icon-login.png";
import KeyboardIcon from "../../assets/icon-keyboard.png";
import LogoutIcon from "../../assets/icon-logout.png";
import YourVideosIcon from "../../assets/icon-your-videos.png";


export default function Header() {

    const { login, logOut, user, openDropDownMenu, setOpenDropDownMenu, dropDownPosition } = useUser();

    const { openMenu, setOpenMenu, openBar, setOpenBar } = useComponentContext();

    const { setSearch } = useSearchContext();

    const { setCategoryId } = useCategoryContext();

    const [clearButton, setClearButton] = useState(false);

    const [openSearch, setOpenSearch] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();

    useEffect(() => {
        if (openDropDownMenu) {
            // Salva a posição atual do scroll
            const scrollY = window.scrollY;

            // Aplica estilos para manter a barra visível mas impedir rolagem
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = '100%';
            document.body.style.overflowY = 'scroll'; // Mantém a barra visível

            return () => {
                // Remove os estilos e restaura a posição do scroll
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                window.scrollTo(0, scrollY);
            };
        }
    }, [openDropDownMenu]);

    useEffect(() => {

        const handleClickOutside = (event: MouseEvent) => {
            // Verifica se o clique foi no Dropdown Menu
            const dropdownElement = document.querySelector('[data-dropdown-menu]');

            // Se clicou no dropdown ou dentro dele, não fecha o menu
            if (dropdownElement && dropdownElement.contains(event.target as Node)) { return; }

            // Se clicou fora do Dropdown, fecha o menu
            setOpenDropDownMenu(false);
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => { document.removeEventListener('mousedown', handleClickOutside); };

    }, []);

    const handleOverlayClick = () => { setOpenMenu(false) };

    const search = () => {
        setOpenSearch(true);
        if (inputRef.current) { inputRef.current.focus(); }
    }

    const handleDropDownMenu = () => { setOpenDropDownMenu((prev: boolean) => !prev) };

    const goOut = () => { logOut(); };

    const goToYourVideos = () => {
        navigate('/yourvideos');
        setOpenDropDownMenu(false);
    };

    const [inputValue, setInputValue] = useState('');

    function handleInput(inputValue: string) {
        setInputValue(inputValue);
        if (inputValue === '') {
            setClearButton(false);
        } else { setClearButton(true); }
    }

    const clearInput = () => {
        setInputValue('');
        setClearButton(false);
        if (inputRef.current) { inputRef.current.focus(); }
    }

    return (
        <Container>

            <LogoContainer>

                <MenuButtonContainer onClick={() => setOpenMenu(!openMenu)} >
                    <ButtonIcon alt="Menu" src={MenuIcon} />
                </MenuButtonContainer>

                <LinkLogo to="/" onClick={() => setCategoryId('0')}>
                    <Logo title="Página Inicial do YouTube" src={YouTubeLogoIcon} />
                </LinkLogo>

            </LogoContainer>

            <ResponsiveSearchButton onClick={() => setOpenSearch(true)}>
                <ButtonIcon title="Pesquisar" src={ResponsiveSearchIcon} />
            </ResponsiveSearchButton>

            <ResponsiveSearchGeneralContainer openSearch={openSearch}>

                <ResponsiveBackButton title="Voltar" onClick={() => setOpenSearch(false)}>
                    <ButtonIcon style={{ width: '20px', height: '20px', margin: '10px 0 0 10px' }} alt="Voltar" src={LeftArrowIcon} />
                </ResponsiveBackButton>

                <ResponsiveSearchContainer>

                    <ResponsiveSearchInputContainer openBar={openBar} onFocus={() => setOpenBar(true)} onBlur={() => setOpenBar(false)}>

                        <HiddenIcon openBar={openBar} alt="" src={SearchIcon} />

                        <SearchInput
                            openBar={openBar}
                            ref={inputRef}
                            value={inputValue}
                            placeholder="Pesquisar"
                            onChange={(e) => {
                                handleInput(e.target.value)
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    setSearch(inputValue)
                                    navigate('/search')
                                    setOpenSearch(false)
                                }
                            }}
                        />

                        <KeyboardContainer alt="Teclado digital" src={KeyboardIcon} />

                        <ClearButton
                            clearButton={clearButton}
                            onClick={clearInput}>

                            <CloseImg src={CloseIcon} />
                        </ClearButton>

                    </ResponsiveSearchInputContainer>

                </ResponsiveSearchContainer>

                <ResponsiveSecondSearchButton onClick={() => {
                    if (inputValue.trim() === '') {
                        alert('Digite algo antes de pesquisar')
                        return;
                    }
                    setSearch(inputValue)
                    navigate('/search')
                }}>
                    <ButtonIcon alt="" src={ResponsiveSearchIcon} />
                </ResponsiveSecondSearchButton>

                <MicButton style={{ marginLeft: '7px' }}>
                    <ButtonIcon alt="" title="Pesquisar com sua voz" src={ResponsiveMicIcon} />
                </MicButton>

            </ResponsiveSearchGeneralContainer>

            <SearchContainer openSearch={openSearch}>


                <SearchInputContainer openBar={openBar} onFocus={() => setOpenBar(true)} onBlur={() => setOpenBar(false)}>

                    <HiddenIcon openBar={openBar} alt="" src={SearchIcon} />

                    <SearchInput
                        openBar={openBar}
                        ref={inputRef}
                        value={inputValue}
                        placeholder="Pesquisar"
                        onChange={(e) => { handleInput(e.target.value); }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                setSearch(inputValue);
                                navigate('/search');
                                setOpenSearch(false);
                            }
                        }} />

                    <KeyboardContainer alt="Teclado digital" src={KeyboardIcon} />

                    <ClearButton
                        clearButton={clearButton}
                        onClick={clearInput}>

                        <CloseImg src={CloseIcon} />

                    </ClearButton>
                </SearchInputContainer>

                <SearchButton onClick={() => {
                    if (inputValue.trim() === '') {
                        alert('Digite algo antes de pesquisar')
                        return;
                    }
                    setSearch(inputValue)
                    navigate('/search');
                }}>
                    <ButtonIcon alt="" src={ResponsiveSearchIcon} />
                </SearchButton>

            </SearchContainer>

            <MicButton>
                <ButtonIcon alt="" title="Pesquisar com sua voz" src={ResponsiveMicIcon} />
            </MicButton>


            <HeaderButton>

                {login ?
                    <>
                        <CreateVideoButtonContainer onClick={() => navigate('/yourVideos')}>
                            <PlusIconContainer alt="" title="Criar" src={PlusIcon} />
                            <span>Criar</span>
                        </CreateVideoButtonContainer>

                        <NotificationIconContainer>
                            <ButtonIcon alt="" title="Notificações" src={NotificationIcon} />
                        </NotificationIconContainer>

                        <ProfileImageContainer onClick={handleDropDownMenu} data-profile-button>
                            <span>{user && user.name ? user.name.charAt(0).toUpperCase() : ''}</span>
                        </ProfileImageContainer>

                        {ReactDOM.createPortal(
                            <DropDownMenu
                                openDropDownMenu={openDropDownMenu}
                                data-dropdown-menu
                                style={{
                                    top: `${dropDownPosition.top}px`,
                                    right: `${dropDownPosition.right}px`
                                }}>

                                <UserInfoContainer>
                                    <DropDownMenuProfileImageContainer onClick={handleDropDownMenu}>
                                        <span>{user && user.name ? user.name.charAt(0).toUpperCase() : ''}</span>
                                    </DropDownMenuProfileImageContainer>

                                    <UserName>{user && user.name ? user.name : ''}</UserName>

                                    <UserNickname>{user && user.nickname ? user.nickname : ''}</UserNickname>
                                </UserInfoContainer>

                                <DropDownMenuContent onClick={goToYourVideos}>
                                    <DropDownMenuButtonIcon alt="ícone logout" src={LogoutIcon} />
                                    <span>Seus vídeos</span>
                                </DropDownMenuContent>

                                <DropDownMenuContent onClick={goOut}>
                                    <DropDownMenuButtonIcon alt="ícone de vídeos" src={YourVideosIcon} />
                                    <span>Sair</span>
                                </DropDownMenuContent>
                            </DropDownMenu>,
                            document.body
                        )}
                    </>
                    :
                    <LoginContainer>

                        <SpanButton onClick={() => navigate('/sign-in')} >
                            <LoginButtonIcon alt="" src={LoginIcon} />
                            Fazer login
                        </SpanButton>

                    </LoginContainer>
                }

            </HeaderButton>

        </Container >
    )
}