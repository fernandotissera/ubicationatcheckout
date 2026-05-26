import type { NubeSDK } from "@tiendanube/nube-sdk-types";
import { Text } from "@tiendanube/nube-sdk-jsx";

export function App(nube: NubeSDK) {
  console.log("[APP] App() iniciada");

  nube.on("shipping:update", ({ shipping }) => {
    if (shipping?.selected) {
      nube.render("after_header", [
        <Text key="ne-correios-pac">This is a custom shipping description</Text>,
      ]);
    }
  });
}