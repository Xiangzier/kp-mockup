import ReaderPage from "@/components/reader/ReaderPage";

export default function ReadC() {
  return (
    <ReaderPage
      version="c"
      homePath="/c"
      libraryPath="/c/library"
      headerTheme={{
        bg: "#EBEEE8",
        navBg: "#FAF7F0",
        text: "#353432",
        primary: "#C23B22",
        primaryHover: "#A32D17",
      }}
    />
  );
}
