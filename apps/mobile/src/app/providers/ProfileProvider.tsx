import {
  type Accessor,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  useContext,
} from 'solid-js';

type ProfileState = {
  nickname: Accessor<string>;
  platform: Accessor<string>;
  studyKey: Accessor<string>;
  displayName: Accessor<string>;
  setNickname: (value: string) => void;
  setPlatform: (value: string) => void;
  setStudyKey: (value: string) => void;
  resetProfile: () => void;
};

const ProfileContext = createContext<ProfileState>();

export function ProfileProvider(props: { children: JSX.Element }) {
  const [nickname, setNickname] = createSignal('');
  const [platform, setPlatform] = createSignal('');
  const [studyKey, setStudyKey] = createSignal('');
  const displayName = createMemo(() => nickname().trim());
  const resetProfile = () => {
    setNickname('');
    setPlatform('');
    setStudyKey('');
  };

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
        resetProfile,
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
