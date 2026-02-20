import { useParams } from "react-router";
import Text from "../components/text";

export default function PagePhotoDetails() {
    const { id } = useParams();

    console.log("ID da foto:", id);
    return (
        <>
            <Text variant="heading-medium">Detalhes da Foto</Text>
        </>
    )
}