import { Container } from '../../../components/Container/Container';
import { Heading } from '../../../features/Heading/Heading';
import { TimeLineTable } from '../../../features/TimeLine/TimeLineTable';
import { TimeLine } from '../../../features/TimeLine/TimeLine';
import { HasIconLink } from '../../../components/Link/HasIconLink';

export const Career = () => {
  return (
    <Container as="section" color="secondary">
      <Heading jpTxt="キャリア" enTxt="My Career" />
      <TimeLineTable>
        <TimeLine
          time="2021.08 - 2022.01"
          txts={[
            <>
              短期雇用で
              <HasIconLink href="https://www.ugooo.co.jp/" target="_blank" hasIcon={true}>
                株式会社UGOOO
              </HasIconLink>
              に入社。Wixを使用したWebサイト制作を行う。
            </>,
          ]}
        />
        <TimeLine
          time="2022.01 - 2022.09"
          txts={[
            <>
              求職者支援訓練校
              <HasIconLink href="https://adjustacademy.com/" target="_blank" hasIcon={true}>
                アジャストアカデミー
              </HasIconLink>
              に入校。
              <br />
              「Webデザイナー・ディレクター・マーケティング養成科」でWebに関する技術を学ぶ。
            </>,
          ]}
        />
        <TimeLine
          time="2022.10 - 2024.12"
          txts={[
            <>
              派遣社員として
              <HasIconLink href="https://www.sangonana.jp/" target="_blank" hasIcon={true}>
                株式会社357
              </HasIconLink>
              、
              <HasIconLink href="https://www.nkz.ac.jp/" target="_blank" hasIcon={true}>
                学校法人 日本教育財団
              </HasIconLink>
              で勤務。
              <br />
              主に教育関連のWebサイトの運用を行う。
            </>,
          ]}
        />
        <TimeLine
          time="2022.10 - 2024.11"
          txts={[
            <>
              派遣社員として
              <HasIconLink href="https://orizo.co.jp/" target="_blank" hasIcon={true}>
                株式会社オリゾ
              </HasIconLink>
              で勤務。その後正社員として入社。
              <br />
              2023年5月よりコーディングチームのリーダーに就く。 美容医療系をはじめとした、様々なWebサイトの制作を行う。
            </>,
          ]}
        />
        <TimeLine
          time="2024.12 - 2025.11"
          txts={[
            <>
              <HasIconLink href="https://orizo.co.jp/" target="_blank" hasIcon={true}>
                株式会社オリゾ
              </HasIconLink>
              退社後、派遣社員として
              <HasIconLink href="https://loft-am.co.jp/" target="_blank" hasIcon={true}>
                株式会社ロフト
              </HasIconLink>
              、
              <HasIconLink href="https://asadigital.co.jp/jp/" target="_blank" hasIcon={true}>
                株式会社ASA
              </HasIconLink>
              で勤務。
              <br />
              ハイエンドクレジットカードやギフトスイーツのブランドサイト、教育機関の公式サイトなど、幅広くWebサイトの制作・運用を行う。
            </>,
          ]}
        />
      </TimeLineTable>
    </Container>
  );
};
