import styled from "styled-components";

const Box = styled.div`
  padding: 45px 20px;
  text-align: center;
  color: #64748b;
`;

export default function Loading() {
  return <Box>Carregando...</Box>;
}