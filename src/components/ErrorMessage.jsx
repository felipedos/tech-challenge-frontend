import styled from "styled-components";

const Box = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 14px 16px;
  border-radius: 10px;
  margin: 20px 0;
`;

export default function ErrorMessage({ children }) {
  return <Box>{children}</Box>;
}