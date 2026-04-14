import ReaderPage from "@/components/reader/ReaderPage";

export default function ReadB() {
  return (
    <ReaderPage
      version="b"
      homePath="/b"
      libraryPath="/b/library"
      headerTheme={{
        bg: "#FDF8ED",
        navBg: "#FFFFFF",
        text: "#1A1A1A",
        primary: "#00438C",
        primaryHover: "#002F63",
      }}
    />
  );
}
