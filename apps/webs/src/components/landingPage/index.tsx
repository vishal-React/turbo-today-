import ContainerWrapper from "./components/ContainerWrapper";
import InnerTable from "./components/InnerTable";
import { name } from "@repo/api-services/configs/test variable/index.ts";
import { Button } from "@repo/ui/button";
console.log("name", name);
const index = () => {
  return (
    <>
      <Button appName="vishal">hello</Button>
      <ContainerWrapper>
        <InnerTable />
      </ContainerWrapper>
    </>
  );
};

export default index;
