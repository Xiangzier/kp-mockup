import ReaderPage from "@/components/reader/ReaderPage";

export default function ReadD() {
  return (
    <ReaderPage
      version="d"
      homePath="/d"
      libraryPath="/d/library"
      headerTheme={{
        bg: "#F8F7F4",
        navBg: "#F5F2ED",
        text: "#353432",
        primary: "#C8A84E",
        primaryHover: "#B09540",
      }}
    />
  );
}
