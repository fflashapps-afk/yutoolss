/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ThumbnailDownloader from './pages/youtube/ThumbnailDownloader';
import TitleGenerator from './pages/youtube/TitleGenerator';
import TagExtractor from './pages/youtube/TagExtractor';
import ChannelIdFinder from './pages/youtube/ChannelIdFinder';
import CaseConverter from './pages/text/CaseConverter';
import WordCounter from './pages/text/WordCounter';
import TextCleaner from './pages/text/TextCleaner';
import JsonFormatter from './pages/developer/JsonFormatter';
import UrlEncoder from './pages/developer/UrlEncoder';
import Base64Converter from './pages/developer/Base64Converter';
import HashGenerator from './pages/developer/HashGenerator';
import YouTubeDescriptionGenerator from './pages/youtube/YouTubeDescriptionGenerator';
import LoremIpsumGenerator from './pages/text/LoremIpsumGenerator';
import LineBreakRemover from './pages/text/LineBreakRemover';
import PasswordGenerator from './pages/security/PasswordGenerator';
import UnitConverter from './pages/utility/UnitConverter';
import HTMLFormatter from './pages/developer/HTMLFormatter';
import CSSFormatter from './pages/developer/CSSFormatter';
import ImageResizer from './pages/image/ImageResizer';
import QRCodeGenerator from './pages/image/QRCodeGenerator';
import ColorPicker from './pages/image/ColorPicker';
import YouTubeVideoDownloader from './pages/youtube/YouTubeVideoDownloader';
import InstagramVideoDownloader from './pages/image/InstagramVideoDownloader';
import YouTubeShortsDownloader from './pages/youtube/YouTubeShortsDownloader';
import QRCodeScanner from './pages/image/QRCodeScanner';
import MobileWidgets from './pages/MobileWidgets';
import About from './pages/About';
import AgeCalculator from './pages/utility/AgeCalculator';
import PercentageCalculator from './pages/utility/PercentageCalculator';
import BinaryConverter from './pages/utility/BinaryConverter';
import TextToSpeech from './pages/text/TextToSpeech';
import UUIDGenerator from './pages/developer/UUIDGenerator';
import JWTDecoder from './pages/developer/JWTDecoder';
import SqlFormatter from './pages/developer/SqlFormatter';
import YamlToJson from './pages/developer/YamlToJson';
import RegexTester from './pages/developer/RegexTester';
import CronGenerator from './pages/developer/CronGenerator';
import MarkdownPreview from './pages/developer/MarkdownPreview';
import XmlFormatter from './pages/developer/XmlFormatter';
import HttpStatusCodes from './pages/developer/HttpStatusCodes';
import MimeTypes from './pages/developer/MimeTypes';
import ColorConverter from './pages/developer/ColorConverter';
import DockerConverter from './pages/developer/DockerConverter';
import WebEditor from './pages/developer/WebEditor';
import AsciiArtGenerator from './pages/developer/AsciiArtGenerator';
import TextDiffChecker from './pages/text/TextDiffChecker';
import ImageToWebP from './pages/image/ImageToWebP';
import ImageCompressor from './pages/image/ImageCompressor';
import PasswordStrengthMeter from './pages/security/PasswordStrengthMeter';
import IpLookup from './pages/security/IpLookup';
import SslChecker from './pages/security/SslChecker';
import WhoisLookup from './pages/security/WhoisLookup';
import MetaTagGenerator from './pages/seo/MetaTagGenerator';
import RobotsGenerator from './pages/seo/RobotsGenerator';
import SitemapGenerator from './pages/seo/SitemapGenerator';
import KeywordResearch from './pages/seo/KeywordResearch';
import BacklinkChecker from './pages/seo/BacklinkChecker';
import Stopwatch from './pages/utility/Stopwatch';
import CountdownTimer from './pages/utility/CountdownTimer';
import WorldClock from './pages/utility/WorldClock';
import BmiCalculator from './pages/utility/BmiCalculator';
import LoanCalculator from './pages/utility/LoanCalculator';
import CurrencyConverter from './pages/utility/CurrencyConverter';
import QuickNotes from './pages/utility/QuickNotes';

// Placeholder for tool pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-zinc-600 dark:text-zinc-400">This tool is coming soon!</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:category" element={<CategoryPage />} />
            <Route path="/youtube/thumbnail" element={<ThumbnailDownloader />} />
            <Route path="/youtube/tags" element={<TagExtractor />} />
            <Route path="/youtube/title-generator" element={<TitleGenerator />} />
            <Route path="/youtube/channel-id" element={<ChannelIdFinder />} />
            <Route path="/text/case-converter" element={<CaseConverter />} />
            <Route path="/text/word-counter" element={<WordCounter />} />
            <Route path="/text/cleaner" element={<TextCleaner />} />
            <Route path="/developer/json-formatter" element={<JsonFormatter />} />
            <Route path="/developer/url-encoder" element={<UrlEncoder />} />
            <Route path="/developer/base64" element={<Base64Converter />} />
            <Route path="/developer/hash-generator" element={<HashGenerator />} />
            <Route path="/youtube/description" element={<YouTubeDescriptionGenerator />} />
            <Route path="/text/lorem-ipsum" element={<LoremIpsumGenerator />} />
            <Route path="/text/line-break-remover" element={<LineBreakRemover />} />
            <Route path="/security/password-generator" element={<PasswordGenerator />} />
            <Route path="/utility/unit-converter" element={<UnitConverter />} />
            <Route path="/developer/html-formatter" element={<HTMLFormatter />} />
            <Route path="/developer/css-formatter" element={<CSSFormatter />} />
            <Route path="/image/resizer" element={<ImageResizer />} />
            <Route path="/image/qr-generator" element={<QRCodeGenerator />} />
            <Route path="/image/qr-scanner" element={<QRCodeScanner />} />
            <Route path="/mobile-widgets" element={<MobileWidgets />} />
            <Route path="/image/color-picker" element={<ColorPicker />} />
            <Route path="/youtube/video-downloader" element={<YouTubeVideoDownloader />} />
            <Route path="/youtube/shorts-downloader" element={<YouTubeShortsDownloader />} />
            <Route path="/instagram/video-downloader" element={<InstagramVideoDownloader />} />
            <Route path="/about" element={<About />} />
            <Route path="/utility/age-calculator" element={<AgeCalculator />} />
            <Route path="/utility/percentage-calculator" element={<PercentageCalculator />} />
            <Route path="/utility/binary-converter" element={<BinaryConverter />} />
            <Route path="/text/text-to-speech" element={<TextToSpeech />} />
            <Route path="/text/diff-checker" element={<TextDiffChecker />} />
            <Route path="/developer/sql-formatter" element={<SqlFormatter />} />
            <Route path="/developer/yaml-to-json" element={<YamlToJson />} />
            <Route path="/developer/regex-tester" element={<RegexTester />} />
            <Route path="/image/to-webp" element={<ImageToWebP />} />
            <Route path="/image/compressor" element={<ImageCompressor />} />
            <Route path="/security/password-strength" element={<PasswordStrengthMeter />} />
            <Route path="/security/ssl-checker" element={<SslChecker />} />
            <Route path="/security/ip-lookup" element={<IpLookup />} />
            <Route path="/security/whois-lookup" element={<WhoisLookup />} />
            <Route path="/seo/keywords" element={<KeywordResearch />} />
            <Route path="/seo/sitemap-generator" element={<SitemapGenerator />} />
            <Route path="/seo/robots-generator" element={<RobotsGenerator />} />
            <Route path="/seo/meta-tags" element={<MetaTagGenerator />} />
            <Route path="/seo/backlink-checker" element={<BacklinkChecker />} />
            <Route path="/utility/stopwatch" element={<Stopwatch />} />
            <Route path="/utility/timer" element={<CountdownTimer />} />
            <Route path="/utility/world-clock" element={<WorldClock />} />
            <Route path="/utility/bmi-calculator" element={<BmiCalculator />} />
            <Route path="/utility/loan-calculator" element={<LoanCalculator />} />
            <Route path="/utility/currency-converter" element={<CurrencyConverter />} />
            <Route path="/utility/notes" element={<QuickNotes />} />
            <Route path="/developer/jwt-decoder" element={<JWTDecoder />} />
            <Route path="/developer/cron-generator" element={<CronGenerator />} />
            <Route path="/developer/markdown-preview" element={<MarkdownPreview />} />
            <Route path="/developer/xml-formatter" element={<XmlFormatter />} />
            <Route path="/developer/uuid-generator" element={<UUIDGenerator />} />
            <Route path="/developer/http-status" element={<HttpStatusCodes />} />
            <Route path="/developer/mime-types" element={<MimeTypes />} />
            <Route path="/developer/color-converter" element={<ColorConverter />} />
            <Route path="/developer/ascii-art" element={<AsciiArtGenerator />} />
            <Route path="/developer/docker-converter" element={<DockerConverter />} />
            <Route path="/developer/site-editor" element={<WebEditor />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


