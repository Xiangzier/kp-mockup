import ReaderPage from "@/components/reader/ReaderPage";

export default function ReadA() {
  return (
    <ReaderPage
      version="a"
      homePath="/a"
      libraryPath="/a/library"
      headerTheme={{
        bg: "#F9F6F2",
        text: "#353432",
        primary: "#BA5B49",
        primaryHover: "#9A4A3B",
      }}
    />
  );
}
