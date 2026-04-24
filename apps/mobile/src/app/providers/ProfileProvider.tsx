import {
  type Accessor,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  useContext,
} from 'solid-js';
import { defaultProfile } from '../../shared/mocks/demo-data';

type ProfileState = {
  nickname: Accessor<string>;
  platform: Accessor<string>;
  studyKey: Accessor<string>;
  displayName: Accessor<string>;
  setNickname: (value: string) => void;
  setPlatform: (value: string) => void;
  setStudyKey: (value: string) => void;
};

const ProfileContext = createContext<ProfileState>();

export function ProfileProvider(props: { children: JSX.Element }) {
  const [nickname, setNickname] = createSignal(defaultProfile.nickname);
  const [platform, setPlatform] = createSignal(defaultProfile.platform);
  const [studyKey, setStudyKey] = createSignal(defaultProfile.studyKey);
  const displayName = createMemo(
    () => nickname().trim() || defaultProfile.nickname,
  );

  return (
    <ProfileContext.Provider
      value={{
        nickname,
        platform,
        studyKey,
        displayName,
        setNickname,
        setPlatform,
        setStudyKey,
      }}
    >
      {props.children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const profile = useContext(ProfileContext);

  if (!profile) {
    throw new Error('useProfile must be used within ProfileProvider');
  }

  return profile;
}
