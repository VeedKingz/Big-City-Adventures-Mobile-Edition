import React from 'react';
import { FolderCode, GitBranch, Smartphone } from 'lucide-react';

const ANDROID_FILES = [
  '.github/workflows/build-android-apk.yml',
  'android-app/build.gradle.kts',
  'android-app/settings.gradle.kts',
  'android-app/app/build.gradle.kts',
  'android-app/app/src/main/AndroidManifest.xml',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/MainActivity.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/model/GameModels.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/data/DistrictCatalog.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/data/ProgressRepository.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/audio/SoundEffects.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/canvas/SceneRenderer.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/canvas/HiddenItemDrawer.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/HomeScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/HiddenObjectScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/PuzzleScreen.kt',
  'android-app/app/src/main/java/com/bigcityadventures/mobile/ui/screens/PassportScreen.kt',
];

export const AndroidBuildView: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl border border-[#E2DDD2] p-6 space-y-6">
      <div className="border-b border-[#E2DDD2] pb-4">
        <h2 className="font-display text-2xl font-bold text-[#10212F]">
          Native Android APK Build
        </h2>
        <p className="text-sm text-[#526273] mt-1">
          The native Kotlin and Jetpack Compose project lives in <code className="font-mono-tabular text-[#0E293B]">android-app/</code> and compiles automatically via GitHub Actions.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#F6F4EE] border border-[#E2DDD2]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#10212F]">
            <GitBranch className="w-4 h-4 text-[#0E293B]" />
            01. Push to GitHub
          </div>
          <p className="text-xs text-[#526273] mt-1.5 leading-relaxed">
            Commit and push the repository to your <code className="font-mono-tabular">main</code> branch on GitHub.
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#F6F4EE] border border-[#E2DDD2]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#10212F]">
            <FolderCode className="w-4 h-4 text-[#0F766E]" />
            02. Run Workflow
          </div>
          <p className="text-xs text-[#526273] mt-1.5 leading-relaxed">
            GitHub Actions installs JDK 17 and Gradle 8.7, then runs <code className="font-mono-tabular">gradle assembleDebug</code>.
          </p>
        </div>
        <div className="p-4 rounded-xl bg-[#F6F4EE] border border-[#E2DDD2]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#10212F]">
            <Smartphone className="w-4 h-4 text-[#D97706]" />
            03. Download APK
          </div>
          <p className="text-xs text-[#526273] mt-1.5 leading-relaxed">
            Open the completed workflow run and download <code className="font-mono-tabular">app-debug.apk</code> from Artifacts.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#10212F] mb-2.5">Included Native Android Source Files</h3>
        <div className="bg-[#0E293B] text-sky-100 rounded-xl p-4 font-mono-tabular text-xs space-y-1.5 overflow-x-auto">
          {ANDROID_FILES.map((file) => (
            <div key={file}>{file}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
