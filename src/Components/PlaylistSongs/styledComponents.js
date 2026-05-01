import styled from 'styled-components'
import {AiOutlineDelete} from 'react-icons/ai'

export const PLayListSongsContainer = styled.li`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    list-style : none;
    list-style-type: none;
    margin : 10px;
`

export const MusicImage = styled.img`
    height : 110px;
    width : 170px;
    margin-right : 15px;
`

export const MusicTitleContainer = styled.div`
    margin-right : 50%;
    padding : 5px;
`

export const MusicName = styled.p`
    font-family : 'Roboto';
    font-size : 21px;
    color: #ffffff;
    font-weight : bold;
`

export const MusicCategory = styled.p`
    font-family : 'Roboto';
    font-size : 15px;
    color: #3b82f6;
    font-weight : bold;
`

export const TimeAndDeleteCon = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`

export const MusicDuration = styled.p`
    font-family : 'Roboto';
    font-size : 15px;
    color: #ffffff;
    font-weight : bold;
    margin : 10px;
`

export const DeleteIcon = styled(AiOutlineDelete)`
    color : #cbd5e1;
`

export const DeleteButton = styled.button`
    background-color: transparent;
    background-size : cover;
    border: none;
    cursor :pointer;
`
