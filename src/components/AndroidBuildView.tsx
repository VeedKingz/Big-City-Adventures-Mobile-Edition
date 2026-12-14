import React from 'react';
import { ArrowLeft, FolderCode, GitBranch, Smartphone } from 'lucide-react';

interface AndroidBuildViewProps {
  onBack: () => void;
}

const ANDROID_FILES = [
  '.github/workflows/build-android-apk.yml',
  'android-app/app/src/main/AndroidManifest.xml (sensorLandscape)',
  'android-app/app/src/main/res/drawable/game_logo.jpg',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/MainActivity.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/HomeScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/HiddenObjectScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/PuzzleScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/PassportScreen.kt',
];

export const AndroidBuildView: React.FC<AndroidBuildViewProps> = ({ onBack }) => {
  return (
    <div className="w-full h-full bg-[#FAF5E8] text-[#10212F] p-5 flex flex-col justify-between overflow-y-auto">
      <div className="flex items-center gap-2 border-b border-[#D97706]/40 pb-3">
        <button
          type="button"
          onClick={onBack}
          className="w-9 h-9 rounded-lg hover:bg-amber-900/10 flex items-center justify-center"
          aria-label="Back to main menu"
        >
          <ArrowLeft className="w-5 h-5 text-[#0E293B]" />
        </button>
        <div>
          <h2 className="font-display text-xl font-bold text-[#0E293B]">
            Native Android APK Build
          </h2>
          <p className="text-xs text-[#526273]">
            Locked to horizontal <code className="font-mono-tabular">sensorLandscape</code> with the game logo bundled in <code className="font-mono-tabular">res/drawable/game_logo.jpg</code>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 my-3">
        <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD2]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E293B]">
            <GitBranch className="w-4 h-4" />
            01. Push to GitHub
          </div>
          <p className="text-[11px] text-[#526273] mt-1">
            Push to <code className="font-mono-tabular">main</code> to trigger the workflow.
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD2]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
            <FolderCode className="w-4 h-4" />
            02. Gradle Build
          </div>
          <p className="text-[11px] text-[#526273] mt-1">
            GitHub Actions compiles with JDK 17 &amp; Gradle 8.7.
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-[#E2DDD2]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#D97706]">
            <Smartphone className="w-4 h-4" />
            03. Install APK
          </div>
          <p className="text-[11px] text-[#526273] mt-1">
            Download <code className="font-mono-tabular">app-debug.apk</code> from Artifacts.
          </p>
        </div>
      </div>

      <div className="bg-[#0E293B] text-sky-100 rounded-xl p-3.5 font-mono-tabular text-[11px] space-y-1">
        {ANDROID_FILES.map((file) => (
          <div key={file}>{file}</div>
        ))}
      </div>
    </div>
  );
};
