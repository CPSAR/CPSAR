/** Width and height are known for bundled photos only; uploads are measured when they load. */
export type GalleryPhoto = { id: string; title: string; src: string; width?: number; height?: number };

/** The photos shown in the homepage strip and the public gallery. */
export const homeGalleryPhotos = [
  { id: "photo-01", title: "Participants listening", src: "/images/HagyImagesStudio0782569627.jpg", width: 2048, height: 3072 },
  { id: "photo-02", title: "CPSAR participant", src: "/images/HagyImagesStudio0782569627(1).jpg", width: 2048, height: 3072 },
  { id: "photo-03", title: "Speaker with a microphone", src: "/images/HagyImagesStudio0782569627(109).jpg", width: 2048, height: 3072 },
  { id: "photo-04", title: "Participants at the event", src: "/images/HagyImagesStudio0782569627(117).jpg", width: 2048, height: 3072 },
  { id: "photo-05", title: "Group in front of the event banner", src: "/images/HagyImagesStudio0782569627(153).jpg", width: 2048, height: 1365 },
  { id: "photo-06", title: "Speaker at the event", src: "/images/HagyImagesStudio0782569627(2).jpg", width: 2048, height: 3072 },
  { id: "photo-07", title: "Panel at the event", src: "/images/HagyImagesStudio0782569627(22).jpg", width: 2048, height: 1365 },
  { id: "photo-08", title: "Participants gathered indoors", src: "/images/HagyImagesStudio0782569627(90).jpg", width: 2048, height: 1365 },
  { id: "photo-09", title: "Outdoor conversation", src: "/images/cpsar-outdoor-conversation.jpg", width: 1707, height: 1449 },
  { id: "photo-10", title: "Workshop audience", src: "/images/cpsar-workshop-audience.webp", width: 2560, height: 1707 },
  { id: "photo-11", title: "Workshop speaker", src: "/images/cpsar-workshop-speaker.webp", width: 2560, height: 1707 },
  { id: "photo-12", title: "Outdoor discussion", src: "/images/cpsar-outdoor-discussion.jpg", width: 1707, height: 1396 },
  { id: "photo-13", title: "Conference panel", src: "/images/cpsar-conference-panel.webp", width: 2560, height: 1707 },
  { id: "photo-14", title: "Delegates group portrait", src: "/images/cpsar-delegates-session.webp", width: 2560, height: 1707 },
  { id: "photo-15", title: "Campus group portrait", src: "/images/cpsar-campus-group.webp", width: 2560, height: 1707 },
  { id: "photo-16", title: "Conference hall", src: "/images/cpsar-conference-hall.webp", width: 2560, height: 1707 },
  { id: "photo-17", title: "CPSAR community group", src: "/images/cpsar-community-group.webp", width: 2560, height: 1707 },
  { id: "photo-18", title: "Outdoor group activity", src: "/images/cpsar-peer-discussion.webp", width: 2560, height: 1707 },
] as const;
