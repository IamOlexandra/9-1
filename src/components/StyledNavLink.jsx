import { NavLink } from "react-router-dom";
import styled from "styled-components";

const StyledNavLink = styled(NavLink) `
    color: #000;

    &.active {
        color: #ff0000;
    }
`;

export default StyledNavLink;