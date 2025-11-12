import localFont from "next/font/local";

export const fontRoboto = localFont({
    src: [
        {
            path: "../../public/assets/fonts/roboto/Roboto-Light.ttf",
            weight: "300",
            style: "normal",
        },
        {
            path: "../../public/assets/fonts/roboto/Roboto-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/assets/fonts/roboto/Roboto-Medium.ttf",
            weight: "500",
            style: "normal",
        },
        {
            path: "../../public/assets/fonts/roboto/Roboto-SemiBold.ttf",
            weight: "600",
            style: "normal",
        },
        {
            path: "../../public/assets/fonts/roboto/Roboto-Bold.ttf",
            weight: "700",
            style: "normal",
        },
        {
            path: "../../public/assets/fonts/roboto/Roboto-Black.ttf",
            weight: "900",
            style: "normal",
        },
    ],
    variable: "--font-roboto",
});
export const fontSegoeUi = localFont({
    src: [
        {
            path: "../../public/assets/fonts/segoeUi/SegoeUI.ttf",
            weight: "300",
            style: "normal",
        },
        // {
        //     path: "../../public/assets/fonts/segoeUi/SegoeUI-Italic.ttf",
        //     weight: "400",
        //     style: "italic",
        // },
        // {
        //     path: "../../public/assets/fonts/segoeUi/SegoeUI-Bold.ttf",
        //     weight: "500",
        //     style: "normal",
        // },
        // {
        //     path: "../../public/assets/fonts/segoeUi/SegoeUI-Bold-Italic.ttf",
        //     weight: "600",
        //     style: "italic",
        // },
    ],
    variable: "--font-segoeui",
});