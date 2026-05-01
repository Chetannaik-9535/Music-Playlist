import styled from 'styled-components'
import {FaSearch} from 'react-icons/fa'

export const BgContainer = styled.div`
    background-color : #152850;
    min-height : 100vh;
`

export const ArtistBg = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    background-image: url('https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-Edsheeran-bg.png');
    background-size: cover;
    height: 370px;
    padding-left : 15px;
`
export const ArtistName = styled.h1`
    font-family : 'Roboto';
    font-size : 30px;
    color: #ffffff;
    font-weight : bold;
     
`
export const Profession = styled.p`
    font-family : 'Roboto';
    font-size : 30px;
    color: #ffffff;
    font-weight : bold;
`

export const NavBarContainer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin : 10px;
    margin-letft: 20px;
    margin-right : 20px;
`

export const NavbarHeading = styled.h1`
    font-family : 'Roboto';
    font-size : 27px;
    color: #ffffff;
    font-weight : bold;
    padding-letft: 40px;
`

export const InputContainer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
     background-color : transparent;
    background-size : cover;

`

export const NavBarSearchInput = styled.input`
    font-family : 'Roboto';
    font-size : 15px;
    color: #cbd5e1;
    font-style : Italic;
    font-weight : bold;
    background-color : transparent;
    background-size : cover;
    height : 30px;
    width : 180px;
    border-radius : 3px;
    border : 1px solid #cbd5e1;
    padding-left : 10px;
    border-right : none;
`
export const SearchIcon = styled(FaSearch)`
    color : #ffffff;
    width : 25px;
    height : 30px;
    padding : 5px;
    border : 1px solid #cbd5e1;
    border-left : none;
    border-radius : 3px;
`

export const NotFoundContainer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
`
export const NoSongsText = styled.p`
    font-family : 'Roboto';
    font-size : 30px;
    color: #ffffff;
    font-weight : bold;
`
