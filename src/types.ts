export type AppView =
  | "downloader"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "disclaimer";

export type DownloaderActiveTab = "all" | "instagram" | "facebook";

export interface DownloadOption {
  quality: string;
  size: string;
  url: string;
  downloadName: string;
}

export interface DownloaderResult {
  platform: "Instagram" | "Facebook";
  type: "reel" | "story" | "post" | "video";
  title: string;
  author: string;
  views: string;
  likes: string;
  duration: string;
  thumbnail: string;
  options: DownloadOption[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: "q1",
    question: "How do I download videos or reels from Instagram and Facebook?",
    answer: "Our downloader is designed to be as simple as possible. Just copy the link of any Reel, Story, Post, or Video from Instagram or Facebook, paste it into our search bar, and click 'Download'. Within seconds, our high-speed engine will parse the link and generate direct, high-quality download links in multiple resolutions."
  },
  {
    id: "q2",
    question: "Do I need to sign up or log in to download videos?",
    answer: "No, you do not need to register, sign up, or link your social accounts. We prioritize your privacy; our service is 100% free and requires zero login credentials to parse public headers. Just open the tool and paste the URL."
  },
  {
    id: "q3",
    question: "Are the downloaded Instagram and Facebook videos in HD quality?",
    answer: "Absolutely! We parse and serve the highest video and photo quality available from the social platforms (HD 1080p, 720p). If a video was uploaded in full-definition formats, you will have the option to download the direct visual stream in 1080p."
  },
  {
    id: "q4",
    question: "Is this media downloader tool legal and safe to use?",
    answer: "Yes, our downloader is completely safe and legal for personal and educational use. We do not store or host any copyrighted content on our servers. All downloads are directly proxied or loaded from the public content delivery networks. Please make sure to respect creators' copyright when downloading and do not re-upload content without permission."
  },
  {
    id: "q5",
    question: "Can I download Stories and Highlights using this tool?",
    answer: "Yes, you can easily download public Instagram Stories and Facebook Stories. Make sure the target account is set to public so our engine can fetch the required open stream links."
  },
  {
    id: "q6",
    question: "Are there any limits on the number of downloads?",
    answer: "No, there are absolutely no premium limits, download caps, or restricted daily usage. You can download as many videos, reels, and stories as you like entirely for free."
  }
];

export const INSTAGRAM_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Copy Media Link",
    description: "Open Instagram and tap the three dots or paper plane share icon on the Reel, Story, or Post you want to save. Choose 'Copy Link'."
  },
  {
    number: "02",
    title: "Paste URL Here",
    description: "Paste the copied URL address into our smart downloader bar at the top of this website. Our system automatically detects the type."
  },
  {
    number: "03",
    title: "Save Your File",
    description: "Click 'Download' to analyze. Select your preferred resolution quality (e.g. 1080p HD, 720p SD, or Audio track) and enjoy your downloaded offline media!"
  }
];

export const FACEBOOK_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Copy Video URL",
    description: "Navigate to Facebook. On any video, Watch stream, or Reel clip, click the Share options and select 'Copy Link'."
  },
  {
    number: "02",
    title: "Insert into Bar",
    description: "Drop the FB clip link into our advanced search box. Use our curated quick-test buttons if you want to preview a demo immediately."
  },
  {
    number: "03",
    title: "Instant Download",
    description: "Hit the 'Get Media' key. Preview the original clip inside our responsive media layer and trigger high-speed downloads directly."
  }
];
