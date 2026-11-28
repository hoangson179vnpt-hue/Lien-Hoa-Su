import type {
  BuddhaArtwork,
  BuddhistSutra,
  DharmaTalk,
  DharmaVideo,
  ZenPoem,
} from '../types/dharma';

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_buddha_sanctuary_1795826761737.jpg',
  jadeLotus: '/src/assets/images/buddha_jade_lotus_1795826762636.jpg',
  monasteryMist: '/src/assets/images/dharma_monastery_mist_1795826762354.jpg',
  candlelight: '/src/assets/images/buddha_meditation_candlelight_1795826763779.jpg',
  bodhiCalligraphy: '/src/assets/images/bodhi_leaf_calligraphy_1795826763138.jpg',
  lotusDawn: '/src/assets/images/lotus_dawn_reflection_1795826763719.jpg',
} as const;

export const DHARMA_TALKS: DharmaTalk[] = [
  {
    id: 'talk-buoc-chan-an-lac',
    title: 'An Nhiên Giữa Dòng Đời Vô Thường',
    subtitle: 'Nghệ thuật dừng lại, nhận diện hơi thở và chạm vào sự bình an có mặt ngay trong phút giây hiện tại.',
    teacher: 'Thiền sư Pháp An',
    category: 'Thiền Quán',
    readMinutes: 7,
    publishedDate: 'Tháng 11, 2026',
    image: IMAGES.monasteryMist,
    imageAlt: 'Mái chùa cổ Việt Nam ẩn hiện trong sương sớm bên hồ sen tĩnh lặng',
    pullQuote:
      'Bình an không nằm ở nơi không có gió bão, mà nằm ở tâm thế vững chãi khi ta biết thở cùng những đổi thay.',
    paragraphs: [
      'Trong nhịp sống hiện đại đầy biến động, con người thường có thói quen chạy về tương lai để tìm kiếm sự an toàn, hoặc ngoái lại quá khứ để tiếc nuối những điều đã qua. Khi tâm trí phân tán như vậy, ngay cả trong khoảnh khắc yên ả nhất, ta vẫn cảm thấy chông chênh và thiếu vắng.',
      'Đức Phật dạy rằng bản chất của vạn vật là vô thường — mọi hiện tượng đều sinh khởi, biến chuyển và hoại diệt theo nhân duyên. Vô thường không phải là bản án bi quan, mà chính là cánh cửa mở ra sự chuyển hóa. Nhờ vô thường, hạt giống nhỏ có thể vươn thành cây bồ đề, nỗi buồn sâu thẳm cũng có ngày lắng dịu như mặt hồ sau cơn mưa.',
      'Thực tập thiền quán không đòi hỏi phải rời bỏ cuộc đời để lên non cao. Ngay khi đang ngồi bên bàn làm việc, đang pha một ấm trà sáng, hay đang lắng nghe một người thân chia sẻ, ta chỉ cần trở về với hơi thở vào và hơi thở ra một cách có ý thức.',
      'Khi thở vào, ta biết mình đang thở vào; khi thở ra, ta mỉm cười buông nhẹ đôi vai đang gồng cứng. Chỉ ba nhịp thở chánh niệm đủ để đưa tâm trở về nhà với thân, giúp ta nhìn rõ hơn những phản ứng vội vã và chọn cách ứng xử từ bi, sáng suốt hơn.',
    ],
    takeaways: [
      'Nhận diện tính vô thường giúp tâm bớt chấp thủ và mở lòng trước đổi thay.',
      'Ba hơi thở chánh niệm là điểm neo đơn giản nhất giữa ngày bận rộn.',
      'Hạnh phúc có mặt ngay khi ta ngừng chạy theo điều kiện ở tương lai.',
    ],
  },
  {
    id: 'talk-tu-dieu-de',
    title: 'Bốn Sự Thật Cao Quý Và Con Đường Thoát Khổ',
    subtitle: 'Hiểu đúng về Khổ đế, Tập đế, Diệt đế và Đạo đế như một lộ trình trị liệu tâm thức thiết thực.',
    teacher: 'Hòa thượng Minh Tuệ',
    category: 'Tứ Diệu Đế',
    readMinutes: 9,
    publishedDate: 'Tháng 10, 2026',
    image: IMAGES.bodhiCalligraphy,
    imageAlt: 'Lá bồ đề vàng bên trang kinh giấy dó và chuỗi hạt gỗ trầm hương',
    pullQuote:
      'Đức Phật không dạy ta né tránh nỗi khổ, Ngài dạy ta gọi đúng tên nỗi khổ để chuyển hóa thành tuệ giác.',
    paragraphs: [
      'Bài pháp đầu tiên Đức Thế Tôn thuyết tại vườn Lộc Uyển cho năm anh em Kiều Trần Như chính là Tứ Diệu Đế. Nhiều người nghe chữ "Khổ" thường vội nghĩ đạo Phật bi quan, nhưng thực chất đó là thái độ trung thực của một vị lương y bắt mạch trước khi kê toa.',
      'Sự thật thứ nhất (Khổ đế) giúp ta thừa nhận rằng trong đời sống có những bất toại nguyện tự nhiên như sinh, lão, bệnh, tử, và những khổ đau do tâm phản ứng như cầu bất đắc, oán tắng hội, ái biệt ly. Thấy rõ nỗi khổ giúp ta thôi trách móc hoàn cảnh.',
      'Sự thật thứ hai (Tập đế) chỉ ra nguồn gốc của khổ đau nằm ở tham ái, sân hận và vô minh — tức là thói quen muốn mọi thứ phải vận hành theo ý mình. Sự thật thứ ba (Diệt đế) khẳng định rằng khi gốc rễ ấy được tháo gỡ, sự an tịnh niết bàn hoàn toàn có thể chứng nghiệm ngay trong đời này.',
      'Sự thật thứ tư (Đạo đế) trao vào tay chúng ta con đường Bát Chánh Đạo gồm tám phương diện thực tập cụ thể từ nhận thức, lời nói, hành động cho đến đời sống nội tâm.',
    ],
    takeaways: [
      'Tứ Diệu Đế là phương pháp chẩn đoán và chuyển hóa khổ đau mang tính khoa học tâm thức.',
      'Hiểu Tập đế là nhìn lại tâm mong cầu của chính mình thay vì đổ lỗi ra bên ngoài.',
      'An lạc (Diệt đế) có thật và có thể thực chứng qua con đường Bát Chánh Đạo.',
    ],
  },
  {
    id: 'talk-bat-chanh-dao',
    title: 'Chánh Ngữ Và Nghệ Thuật Lắng Nghe Sâu',
    subtitle: 'Ứng dụng Bát Chánh Đạo vào giao tiếp hằng ngày để hàn gắn những rạn nứt trong gia đình và cộng đồng.',
    teacher: 'Sư cô Huệ Liên',
    category: 'Bát Chánh Đạo',
    readMinutes: 6,
    publishedDate: 'Tháng 10, 2026',
    pullQuote:
      'Một lời nói xuất phát từ tâm lắng nghe có sức nâng đỡ như giọt sương mai trên cánh sen.',
    paragraphs: [
      'Trong Bát Chánh Đạo, Chánh Ngữ thường được nhắc đến với bốn giới hạn: không nói dối, không nói lời chia rẽ, không nói lời thô ác và không nói lời phù phiếm. Tuy nhiên, ở tầng sâu hơn, Chánh Ngữ là biết nói sự thật bằng ngôn từ ái ngữ và đúng thời điểm.',
      'Trước khi cất lời, người thực tập chánh niệm tự hỏi ba câu: Điều này có thật không? Điều này có lợi ích không? Và điều này có được nói với tâm từ bi không? Nếu thiếu một trong ba yếu tố ấy, sự im lặng tỉnh thức sẽ quý giá hơn nhiều lần.',
      'Song hành cùng Chánh Ngữ là hạnh lắng nghe sâu. Khi ta ngồi xuống lắng nghe người khác chỉ với một mục đích duy nhất là giúp họ vơi đi nỗi niềm, không ngắt lời, không vội phán xét, thì bản thân sự hiện diện ấy đã là một pháp thoại sống động.',
    ],
    takeaways: [
      'Kiểm tra lời nói qua ba tiêu chí: Chân thật, Lợi ích và Từ ái.',
      'Lắng nghe không phán xét là món quà quý nhất ta có thể trao cho người thương.',
      'Im lặng chánh niệm ngăn chặn nhiều tổn thương không đáng có.',
    ],
  },
  {
    id: 'talk-tra-thien',
    title: 'Chén Trà Buổi Sáng Và Tâm Bất Động',
    subtitle: 'Mang thiền tập vào từng việc nhỏ: uống trà, quét sân, rửa bát và đi bộ dưới hàng cây.',
    teacher: 'Thiền sư Trí Quang',
    category: 'Đời Sống Tỉnh Thức',
    readMinutes: 5,
    publishedDate: 'Tháng 9, 2026',
    pullQuote:
      'Khi uống trà, chỉ có trà và ta hiện hữu; đó là lúc trăm năm thu gọn trong một hơi ấm.',
    paragraphs: [
      'Có vị học giả hỏi thiền sư: "Ngài tu tập hằng ngày thế nào?" Thiền sư đáp: "Đói thì ăn, mệt thì ngủ." Học giả ngạc nhiên: "Ai mà chẳng làm thế?" Thiền sư mỉm cười: "Người đời khi ăn còn mải lo trăm chuyện, khi ngủ còn mộng mị ngàn điều; còn ta khi ăn chỉ biết ăn, khi ngủ chỉ biết ngủ."',
      'Sự tỉnh thức trong đời sống thường nhật không cần những nghi lễ phức tạp. Khi bưng chén trà ấm trên tay, hãy cảm nhận hơi ấm lan qua lòng bàn tay, hương thơm nhẹ dịu nơi cánh mũi và vị chát thanh thoát trên đầu lưỡi.',
      'Mỗi bước chân từ cửa nhà ra ngõ, mỗi lần quét những chiếc lá vàng rụng nơi thềm, đều là cơ hội để gom tâm tán loạn về một mối. Dần dần, công việc không còn là gánh nặng phải làm cho xong, mà trở thành không gian nuôi dưỡng sự tĩnh tại.',
    ],
    takeaways: [
      'Làm trọn vẹn một việc tại một thời điểm là nền tảng của thiền sinh hoạt.',
      'Cảm nhận trực tiếp qua giác quan giúp cắt đứt dòng suy nghĩ miên man.',
      'Sự bình dị mỗi sáng chứa đựng trọn vẹn tinh thần Phật pháp.',
    ],
  },
  {
    id: 'talk-tam-tu-bi',
    title: 'Nuôi Dưỡng Tâm Từ Bi Bắt Đầu Từ Tự Thân',
    subtitle: 'Muốn thương yêu người khác bền vững, trước hết cần học cách ôm ấp và tha thứ cho những vụng về của chính mình.',
    teacher: 'Sư cô Tâm Hiền',
    category: 'Đời Sống Tỉnh Thức',
    readMinutes: 7,
    publishedDate: 'Tháng 9, 2026',
    pullQuote:
      'Tâm từ không phải là sự yếu mềm, mà là sức mạnh bao dung đủ lớn để không làm đau mình và không làm đau người.',
    paragraphs: [
      'Nhiều người thực hành tâm từ thường hướng lòng thương đến cha mẹ, bạn bè và muôn loài, nhưng lại quên mất một đối tượng ở gần nhất: chính bản thân mình. Khi phạm sai lầm, ta dễ dàng tự trách móc khắc nghiệt hơn cả cách ta đối xử với người xa lạ.',
      'Trong kinh Từ Bi, câu đầu tiên luôn bắt đầu bằng ước nguyện "Nguyện cho tôi được an lạc, thoát khỏi khổ đau và oan trái". Đây không phải sự ích kỷ, mà là nguyên tắc của một người thắp đèn: ngọn nến phải tự cháy sáng thì mới có thể truyền ánh sáng sang những ngọn nến khác.',
      'Khi nhận ra bên trong mình cũng có một đứa trẻ từng tổn thương và đang cố gắng học hỏi từng ngày, ta sẽ nhìn mình bằng ánh mắt hiền hòa hơn. Từ mảnh đất bình yên ấy, tình thương dành cho tha nhân tự nhiên nảy nở mà không cần gượng ép.',
    ],
    takeaways: [
      'Tự từ bi là nền móng để lòng thương yêu người khác không biến thành kiệt sức.',
      'Nhận diện giọng nói phê phán nội tâm và thay bằng lời nâng đỡ dịu dàng.',
      'Bao dung với chính mình giúp ta dễ dàng cảm thông với lỗi lầm của người.',
    ],
  },
];

export const DHARMA_VIDEOS: DharmaVideo[] = [
  {
    id: 'video-thien-buong-thu',
    title: 'Thiền Quán Buông Thư & Trở Về Hơi Thở',
    speaker: 'Thiền sư Pháp An',
    topic: 'Hướng dẫn thực hành',
    durationSec: 45,
    publishedDate: 'Tháng 11, 2026',
    thumbnail: IMAGES.heroSanctuary,
    thumbnailAlt: 'Tôn tượng Đức Phật Thích Ca giữa sân chùa tĩnh lặng trong nắng sớm',
    description:
      'Bài thiền dẫn ngắn giúp thả lỏng thân thể, điều hòa hơi thở và lắng dịu tâm trí sau một ngày làm việc.',
    cues: [
      {
        startSec: 0,
        endSec: 9,
        chapter: '01 · An vị',
        text: 'Mời bạn ngồi thật vững chãi, giữ lưng thẳng nhưng không gồng cứng, hai bàn tay đặt nhẹ trên đùi.',
      },
      {
        startSec: 9,
        endSec: 18,
        chapter: '02 · Hơi thở vào',
        text: 'Hít vào một hơi thật sâu và êm ái... cảm nhận luồng không khí mát lành đi vào lồng ngực.',
      },
      {
        startSec: 18,
        endSec: 27,
        chapter: '03 · Buông thư',
        text: 'Thở ra chầm chậm... cho phép đôi vai, vầng trán và vùng cổ được thả lỏng hoàn toàn.',
      },
      {
        startSec: 27,
        endSec: 36,
        chapter: '04 · Hiện tiền',
        text: 'Không cần đuổi theo suy nghĩ quá khứ, không cần lo âu về ngày mai — chỉ có hơi thở đang diễn ra.',
      },
      {
        startSec: 36,
        endSec: 45,
        chapter: '05 · Hồi hướng',
        text: 'Mỉm cười nhẹ nhàng với sự sống trong mình, và mang sự bình an này vào từng bước chân sắp tới.',
      },
    ],
  },
  {
    id: 'video-quan-niem-vo-thuong',
    title: 'Quán Niệm Vô Thường Trước Hồ Sen Sớm',
    speaker: 'Sư cô Huệ Liên',
    topic: 'Pháp thoại ngắn',
    durationSec: 40,
    publishedDate: 'Tháng 10, 2026',
    thumbnail: IMAGES.lotusDawn,
    thumbnailAlt: 'Hồ sen nở rộ trong ánh bình minh yên bình',
    description:
      'Suy ngẫm về vẻ đẹp của hoa sen và bài học buông xả những chấp niệm để tâm hồn luôn thanh thoát.',
    cues: [
      {
        startSec: 0,
        endSec: 10,
        chapter: '01 · Khởi niệm',
        text: 'Đóa sen vươn lên từ bùn sâu nhưng cánh hoa vẫn giữ được vẻ thanh khiết không vướng bụi trần.',
      },
      {
        startSec: 10,
        endSec: 20,
        chapter: '02 · Chuyển hóa',
        text: 'Những khó khăn trong đời sống chính là lớp bùn nuôi dưỡng hạt giống tuệ giác và lòng kiên nhẫn.',
      },
      {
        startSec: 20,
        endSec: 30,
        chapter: '03 · Buông xả',
        text: 'Nhìn thấy mọi pháp đều vô thường đổi thay, lòng ta tự khắc bớt nặng nề trước được mất hơn thua.',
      },
      {
        startSec: 30,
        endSec: 40,
        chapter: '04 · Tĩnh lặng',
        text: 'Giữ tâm như mặt hồ sớm, đón nhận ánh sáng bình minh mà chẳng gợn sóng âu lo.',
      },
    ],
  },
  {
    id: 'video-anh-nen-chanh-niem',
    title: 'Ngọn Nến Trí Tuệ Trong Đêm Tĩnh Mịch',
    speaker: 'Hòa thượng Minh Tuệ',
    topic: 'Tọa thiền buổi tối',
    durationSec: 36,
    publishedDate: 'Tháng 10, 2026',
    thumbnail: IMAGES.candlelight,
    thumbnailAlt: 'Tôn tượng Đức Phật dưới ánh nến sáp ong ấm áp trong chánh điện',
    description:
      'Khoảnh khắc lắng tâm cuối ngày để nhìn lại ba nghiệp Thân - Khẩu - Ý trong sự bao dung và tỉnh thức.',
    cues: [
      {
        startSec: 0,
        endSec: 9,
        chapter: '01 · Tĩnh tọa',
        text: 'Khi màn đêm buông xuống, hãy khép lại mọi bận rộn bên ngoài để trở về thăm lại ngôi nhà nội tâm.',
      },
      {
        startSec: 9,
        endSec: 18,
        chapter: '02 · Soi chiếu',
        text: 'Như ngọn nến nhỏ xua tan bóng tối ngàn năm, một niệm tỉnh thức có thể soi sáng cả ngày dài.',
      },
      {
        startSec: 18,
        endSec: 27,
        chapter: '03 · Tha thứ',
        text: 'Nếu hôm nay còn lỡ lời hay phiền muộn, hãy nhẹ nhàng phát nguyện sửa mình trong tình thương.',
      },
      {
        startSec: 27,
        endSec: 36,
        chapter: '04 · An giấc',
        text: 'Gửi lòng biết ơn đến vạn duyên đã nâng đỡ ta suốt một ngày qua, rồi an nghỉ trong chánh niệm.',
      },
    ],
  },
  {
    id: 'video-thien-hanh',
    title: 'Thiền Hành: Mỗi Bước Chân Là Một Bông Sen',
    speaker: 'Thiền sư Trí Quang',
    topic: 'Thiền sinh hoạt',
    durationSec: 36,
    publishedDate: 'Tháng 9, 2026',
    thumbnail: IMAGES.monasteryMist,
    thumbnailAlt: 'Hành lang gỗ chùa cổ bên hồ sen trong sương mai',
    description:
      'Hướng dẫn đi bộ chánh niệm nơi sân chùa hoặc công viên, đưa tâm an trú vào từng bước chân tiếp xúc mặt đất.',
    cues: [
      {
        startSec: 0,
        endSec: 9,
        chapter: '01 · Khởi bước',
        text: 'Bước đi chậm rãi, không vội vã đến một đích nào cả; đích đến chính là bước chân hiện tại.',
      },
      {
        startSec: 9,
        endSec: 18,
        chapter: '02 · Tiếp xúc',
        text: 'Cảm nhận lòng bàn chân chạm nhẹ mặt đất vững chãi, như đang nâng niu sự sống nhiệm mầu.',
      },
      {
        startSec: 18,
        endSec: 27,
        chapter: '03 · Phối hợp hơi thở',
        text: 'Hít vào đi hai bước, thở ra đi hai bước, giữ nhịp điệu thư thái và đều đặn.',
      },
      {
        startSec: 27,
        endSec: 36,
        chapter: '04 · An trú',
        text: 'Bất cứ nơi đâu có bước chân tỉnh thức, nơi đó liền trở thành đất tịnh.',
      },
    ],
  },
];

export const BUDDHIST_SUTRAS: BuddhistSutra[] = [
  {
    id: 'sutra-bat-nha',
    title: 'Bát Nhã Ba La Mật Đa Tâm Kinh',
    paliOrSanskrit: 'Prajñāpāramitā Hṛdaya Sūtra',
    tradition: 'Đại Thừa · Bản Việt dịch phổ thông',
    chantMinutes: 5,
    openingInvocation: 'Nam Mô Bổn Sư Thích Ca Mâu Ni Phật (3 lần)',
    verses: [
      {
        id: 'bn-1',
        stanza:
          'Quán Tự Tại Bồ Tát hành thâm Bát Nhã Ba La Mật Đa thời, chiếu kiến ngũ uẩn giai không, độ nhất thiết khổ ách.',
        commentary:
          'Khi Bồ Tát Quán Tự Tại thực hành sâu sắc trí tuệ Bát Nhã, Ngài soi thấy năm uẩn (Sắc, Thọ, Tưởng, Hành, Thức) đều có bản chất duyên sinh không có tự tính cố định, nhờ đó vượt qua mọi khổ đau.',
      },
      {
        id: 'bn-2',
        stanza:
          'Xá Lợi Tử! Sắc bất dị không, không bất dị sắc; sắc tức thị không, không tức thị sắc; thọ, tưởng, hành, thức diệc phục như thị.',
        commentary:
          'Hình tướng hiện hữu (Sắc) và tính Không (bản chất tương duyên, vô thường) không tách rời nhau. Mọi cảm giác, tri giác, tâm hành và nhận thức đều vận hành theo cùng nguyên lý ấy.',
      },
      {
        id: 'bn-3',
        stanza:
          'Xá Lợi Tử! Thị chư pháp không tướng, bất sinh bất diệt, bất cấu bất tịnh, bất tăng bất giảm.',
        commentary:
          'Nhìn ở tầng bản thể chân như, các pháp vượt khỏi ranh giới nhị nguyên sinh diệt, dơ sạch, thêm bớt; nhờ vậy tâm không còn bị dao động bởi những biến tướng bên ngoài.',
      },
      {
        id: 'bn-4',
        stanza:
          'Dĩ vô sở đắc cố, Bồ Đề Tát Đỏa y Bát Nhã Ba La Mật Đa cố, tâm vô quái ngại; vô quái ngại cố, vô hữu khủng bố, viễn ly điên đảo mộng tưởng, cứu cánh Niết Bàn.',
        commentary:
          'Vì không còn tâm bám chấp cầu được, hành giả nương tựa trí tuệ Bát Nhã nên tâm không vướng mắc; không vướng mắc nên không sợ hãi, lìa xa vọng tưởng và đạt đến an tịnh rốt ráo.',
      },
      {
        id: 'bn-5',
        stanza:
          'Cố thuyết Bát Nhã Ba La Mật Đa chú, tức thuyết chú viết: Yết đế, yết đế, ba la yết đế, ba la tăng yết đế, Bồ đề tát bà ha.',
        commentary:
          'Câu thần chú kết tinh tinh thần vượt thoát: Đã qua rồi, đã qua rồi, đã qua tới bờ bên kia, tất cả cùng qua tới bờ giác ngộ an vui.',
      },
    ],
    closingDedication: 'Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sinh, đều trọn thành Phật đạo.',
  },
  {
    id: 'sutra-tu-bi',
    title: 'Kinh Từ Bi (Karanīya Mettā Sutta)',
    paliOrSanskrit: 'Kinh Tạng Pāli · Tiểu Bộ Kinh',
    tradition: 'Nguyên Thủy · Bản dịch Việt ngữ',
    chantMinutes: 6,
    openingInvocation: 'Nam Mô Từ Bi Giáo Chủ Thích Ca Mâu Ni Phật',
    verses: [
      {
        id: 'tb-1',
        stanza:
          'Người thực hành thiện pháp để đạt cảnh giới bình an cần có khả năng kham nhẫn, ngay thẳng, khiêm cung, nhu hòa, không tự cao.',
        commentary:
          'Nền tảng của tâm từ là đức tính chân thật, biết đủ và giản dị trong nếp sống hằng ngày.',
      },
      {
        id: 'tb-2',
        stanza:
          'Sống biết đủ, dễ nuôi, ít bận rộn, đời sống thanh đạm, các căn lắng dịu, trí tuệ sáng suốt, không kiêu mạn và không tham đắm gia quyến.',
        commentary:
          'Khi nhu cầu vật chất tối giản và giác quan được gìn giữ trong chánh niệm, năng lượng bình an sẽ tự nhiên dồi dào.',
      },
      {
        id: 'tb-3',
        stanza:
          'Nguyện cho mọi loài hữu tình, dù yếu hay mạnh, lớn hay nhỏ, thấy được hay không thấy được, ở gần hay ở xa, đã sinh hay sắp sinh, tất cả đều được sống an vui.',
        commentary:
          'Trải rộng tâm từ không phân biệt ranh giới loài nào, khoảng cách địa lý hay thiện cảm cá nhân.',
      },
      {
        id: 'tb-4',
        stanza:
          'Như người mẹ hiền đem cả thân mạng che chở cho đứa con độc nhất của mình, cũng vậy, hãy trải tâm từ vô lượng đến tất cả muôn loài.',
        commentary:
          'Hình ảnh đẹp nhất trong kinh điển về tình thương vô điều kiện, không tính toán và luôn sẵn sàng bảo hộ sự sống.',
      },
    ],
    closingDedication: 'Nguyện cho khắp muôn loài đều không oan trái, không sân hận, thân tâm thường an lạc.',
  },
  {
    id: 'sutra-phuoc-duc',
    title: 'Kinh Phước Đức (Maṅgala Sutta)',
    paliOrSanskrit: 'Kinh Tạng Pāli · Tập Kinh (Sutta Nipāta)',
    tradition: 'Nguyên Thủy · Bản dịch Việt ngữ',
    chantMinutes: 5,
    openingInvocation: 'Kính lễ Đức Thế Tôn, Bậc Ứng Cúng, Chánh Biến Tri',
    verses: [
      {
        id: 'pd-1',
        stanza:
          'Không thân cận kẻ ác, gần gũi bậc hiền trí, tôn kính bậc đáng kính — ấy là phước đức lớn nhất.',
        commentary:
          'Môi trường sống và bạn lành (thiện tri thức) quyết định chiều hướng trưởng thành của tâm thức.',
      },
      {
        id: 'pd-2',
        stanza:
          'Sống ở nơi thích hợp, đã tạo nhân lành từ trước, tự đặt mình vào chánh hướng — ấy là phước đức lớn nhất.',
        commentary:
          'Phước lành không đến từ cầu xin may rủi mà đến từ sự chuẩn bị nhân duyên thiện lành và định hướng đúng đắn.',
      },
      {
        id: 'pd-3',
        stanza:
          'Học rộng và khéo nghề, rèn luyện giới hạnh tốt đẹp, nói lời ái ngữ chân thành — ấy là phước đức lớn nhất.',
        commentary:
          'Đạo Phật khuyến khích sự tinh thông nghề nghiệp lương thiện song hành với đạo đức và lời nói ôn hòa.',
      },
      {
        id: 'pd-4',
        stanza:
          'Hiếu dưỡng cha mẹ, thương yêu nâng đỡ gia đình, làm nghề nghiệp thanh cao; bố thí và sống đúng pháp — ấy là phước đức lớn nhất.',
        commentary:
          'Bổn phận gia đình, lòng hiếu thảo và tinh thần sẻ chia chính là mảnh đất nuôi dưỡng phước báu vững bền.',
      },
      {
        id: 'pd-5',
        stanza:
          'Chạm duyên đời tâm không lay chuyển, hết ưu tư, trong sạch và an ổn — ấy là phước đức lớn nhất.',
        commentary:
          'Đỉnh cao của mọi phước đức là nội tâm bình an, vững chãi giữa thăng trầm của cuộc thế.',
      },
    ],
    closingDedication: 'Thực hành theo các thiện pháp ấy, đi đến đâu cũng được bình an và thắng lợi trong chánh pháp.',
  },
  {
    id: 'sutra-sam-hoi',
    title: 'Kinh Sám Hối Sáu Căn',
    paliOrSanskrit: 'Nghi thức tụng niệm Việt Nam',
    tradition: 'Truyền thống Phật giáo Việt Nam',
    chantMinutes: 7,
    openingInvocation: 'Chí tâm đảnh lễ Nam Mô Cầu Sám Hối Bồ Tát Ma Ha Tát',
    verses: [
      {
        id: 'sh-1',
        stanza:
          'Xưa kia từng tạo bao nghiệp ác, đều do vô thủy tham sân si; từ thân, miệng, ý phát sinh ra, hết thảy con nay xin sám hối.',
        commentary:
          'Nhìn nhận thẳng thắn ba gốc rễ tham, sân, si đã dẫn dắt lời nói, hành động và ý nghĩ trong quá khứ để phát nguyện chuyển hóa.',
      },
      {
        id: 'sh-2',
        stanza:
          'Sám hối mắt thường hay nhìn sắc đẹp mà sinh lòng tham đắm, thấy điều trái ý liền nổi giận hờn; nguyện nay giữ mắt nhìn đời bằng ánh mắt từ bi.',
        commentary:
          'Phòng hộ nhãn căn giúp ta thấy sự vật đúng như bản chất, không bị cuốn theo sự hơn thua bề ngoài.',
      },
      {
        id: 'sh-3',
        stanza:
          'Sám hối tai thường ưa nghe lời êm dịu nịnh bợ, tránh nghe lời ngay thật khuyên răn; nguyện nay giữ tai lắng nghe tiếng khổ của muôn loài.',
        commentary:
          'Thanh lọc nhĩ căn để chuyển sự hiếu kỳ tầm thường thành khả năng lắng nghe sâu sắc.',
      },
      {
        id: 'sh-4',
        stanza:
          'Tội từ tâm khởi đem tâm sám; tâm kia đã tịnh tội liền tiêu. Tội tiêu tâm tịnh thảy đều không; ấy mới gọi là chân sám hối.',
        commentary:
          'Sám hối chân chính không phải là tự dằn vặt mãi không dứt, mà là làm cho tâm trở nên trong sáng và không lặp lại lỗi cũ.',
      },
    ],
    closingDedication: 'Nam Mô Thanh Tịnh Hải Chúng Bồ Tát Ma Ha Tát.',
  },
];

export const ZEN_POEMS: ZenPoem[] = [
  {
    id: 'poem-cao-tat-thi-chung',
    title: 'Cáo Tật Thị Chúng',
    author: 'Thiền sư Mãn Giác',
    era: 'Thời Lý · Thế kỷ XI',
    lines: [
      'Xuân khứ bách hoa lạc,',
      'Xuân đáo bách hoa khai.',
      'Sự trục nhãn tiền quá,',
      'Lão tòng đầu thượng lai.',
      'Mạc vị xuân tàn hoa lạc tận,',
      'Đình tiền tạc dạ nhất chi mai.',
    ],
    reflection:
      'Bài kệ bất hủ về vẻ đẹp bất diệt của tâm thức giác ngộ: giữa vòng quay sinh diệt của mùa xuân và tuổi tác, vẫn còn đó một nhành mai nở rộ trước sân thiền vượt ngoài thời gian.',
  },
  {
    id: 'poem-cu-tran-lac-dao',
    title: 'Cư Trần Lạc Đạo (Trích Đoạn)',
    author: 'Phật Hoàng Trần Nhân Tông',
    era: 'Thiền phái Trúc Lâm · Thế kỷ XIII',
    lines: [
      'Ở đời vui đạo hãy tùy duyên,',
      'Đói cứ ăn no, mệt ngủ liền.',
      'Trong nhà có báu thôi tìm kiếm,',
      'Đối cảnh vô tâm chớ hỏi thiền.',
    ],
    reflection:
      'Tinh thần nhập thế đặc sắc của Phật giáo Trúc Lâm Yên Tử: đạo không nằm ngoài cuộc sống thường nhật, chỉ cần giữ tâm bình thản và tùy duyên thuận pháp.',
  },
  {
    id: 'poem-ngon-hoai',
    title: 'Ngôn Hoài',
    author: 'Thiền sư Không Lộ',
    era: 'Thời Lý · Thế kỷ XI',
    lines: [
      'Trạch đắc long xà địa khả cư,',
      'Dã tình chung nhật lạc vô dư.',
      'Hữu thời trực thượng cô phong đỉnh,',
      'Trường khiếu nhất thanh hàn thái hư.',
    ],
    reflection:
      'Tâm hồn khoáng đạt hòa quyện cùng núi sông mây nước, nơi không gian nội tâm rộng mở không còn ranh giới chật hẹp của bản ngã.',
  },
  {
    id: 'poem-tuc-canh',
    title: 'Xuân Nhật Tức Sự',
    author: 'Thiền sư Huyền Quang',
    era: 'Trúc Lâm Tam Tổ · Thế kỷ XIV',
    lines: [
      'Nhị nguyệt xuân phong suy khách y,',
      'Tiểu khê thanh thủy nhiễu tùng phi.',
      'Phóng ca tự giác thiên chân tại,',
      'Bất học Phù Khâu tụ thủ quy.',
    ],
    reflection:
      'Gió xuân tháng hai thổi nhẹ áo khách tu hành, suối nhỏ nước trong uốn quanh cửa tùng. Hạnh phúc chân thật có mặt ngay trong sự hài hòa cùng thiên nhiên.',
  },
  {
    id: 'poem-tieng-chuong',
    title: 'Tiếng Chuông Chùa Cổ',
    author: 'Thiền thi hiện đại',
    era: 'Tuyển tập Tĩnh Viện',
    lines: [
      'Chuông ngân một tiếng giữa chiều sương,',
      'Gột sạch bụi hồng vạn dặm đường.',
      'Ngồi xuống bên hiên nhìn khói tỏa,',
      'Thở vào nhẹ nhõm, thở ra thương.',
    ],
    reflection:
      'Một bài thơ bốn câu dùng làm lời nhắc nhở mỗi khi nghe tiếng chuông ngân, giúp buông xuống những gánh nặng trên vai.',
  },
  {
    id: 'poem-sen-no',
    title: 'Búp Sen Đầu Hạ',
    author: 'Tuyển tập Thiền Ca',
    era: 'Tuyển tập Tĩnh Viện',
    lines: [
      'Lặng lẽ bùn sâu ủ nụ ngà,',
      'Qua đêm sương lạnh nở thành hoa.',
      'Chẳng cần khoe sắc cùng ong bướm,',
      'Một thoáng hương đưa đủ đậm đà.',
    ],
    reflection:
      'Sự tu tập âm thầm nhưng bền bỉ giống như nụ sen dưới nước đục, đến đủ ngày đủ duyên tự nhiên tỏa hương thanh khiết.',
  },
];

export const BUDDHA_ARTWORKS: BuddhaArtwork[] = [
  {
    id: 'art-shakyamuni-courtyard',
    accessionNo: 'LHT.2026.01',
    title: 'Đức Phật Thích Ca Thiền Tọa Nơi Sân Đá Cổ',
    subject: 'Tôn tượng Đức Phật Thích Ca Mâu Ni',
    medium: 'Đồng cổ phủ rêu phong · Sân đá tự nhiên',
    lighting: 'Nắng sớm xuyên sương núi vùng cao',
    image: IMAGES.heroSanctuary,
    alt: 'Tôn tượng Đức Phật Thích Ca bằng đồng ngồi thiền giữa sân chùa cổ trong sương mai và chậu hoa sen',
    aspect: '4/3',
    caption: 'Fig. 1 — Tôn tượng Thích Ca Mâu Ni trong tư thế kiết già định tĩnh trước sân chùa cổ.',
    contemplation:
      'Ánh mắt khép hờ nhìn xuống nhắc nhở người chiêm bái quay về quan sát nội tâm mình, nơi bình an vốn có sẵn.',
  },
  {
    id: 'art-amitabha-bodhi',
    accessionNo: 'LHT.2026.02',
    title: 'Tượng Đá Cổ Dưới Tán Lá Bồ Đề',
    subject: 'Tôn tượng Đức Phật A Di Đà thủ ấn Giáo Hóa',
    medium: 'Đá sa thạch chạm khắc thủ công',
    lighting: 'Ánh nắng lọc qua tán lá bồ đề buổi trưa',
    image: IMAGES.jadeLotus,
    alt: 'Tượng Phật đá cổ ngồi thiền dưới tán lá bồ đề với những đốm nắng dịu nhẹ trên vai',
    aspect: '3/4',
    caption: 'Fig. 2 — Đá và rêu xanh hòa vào nhau như minh chứng cho sự tĩnh tại vượt thời gian.',
    contemplation:
      'Từng vệt nắng đung đưa qua kẽ lá không làm lay động vẻ an nhiên của tôn tượng, gợi nhắc tâm bất động giữa vạn biến.',
  },
  {
    id: 'art-pagoda-mist',
    accessionNo: 'LHT.2026.03',
    title: 'Thiền Viện Trong Sương Mai Bên Hồ Sen',
    subject: 'Kiến trúc cổ tự & Hành lang thiền hành',
    medium: 'Gỗ lim cổ truyền · Ngói âm dương',
    lighting: 'Ánh sáng khuếch tán lúc bình minh',
    image: IMAGES.monasteryMist,
    alt: 'Mái ngói cong và hành lang gỗ chùa Việt Nam bên hồ sen phủ sương mù buổi sớm',
    aspect: '4/3',
    caption: 'Fig. 3 — Không gian hành lang gỗ nơi chư Tăng tĩnh tọa và thiền hành mỗi sáng sớm.',
    contemplation:
      'Sự giao hòa giữa kiến trúc truyền thống và mặt nước phẳng lặng tạo nên trường năng lượng thanh tịnh cho người đến viếng.',
  },
  {
    id: 'art-candlelight-shrine',
    accessionNo: 'LHT.2026.04',
    title: 'Ánh Nến Sáp Ong Và Khói Trầm Trong Chánh Điện',
    subject: 'Đức Phật Tĩnh Tọa Nơi Chánh Điện Tối',
    medium: 'Tượng đồng thếp vàng cổ · Nến sáp ong',
    lighting: 'Ánh nến ấm áp giữa không gian gỗ trầm',
    image: IMAGES.candlelight,
    alt: 'Tượng Phật bằng đồng bên ánh nến sáp ong vàng ấm và làn khói hương trầm mảnh mai',
    aspect: '4/3',
    caption: 'Fig. 4 — Làn hương trầm quyện trong ánh nến như biểu tượng của giới đức lan tỏa.',
    contemplation:
      'Trong tĩnh lặng của buổi công phu tối, ánh nến nhỏ đủ sưởi ấm cả không gian và soi sáng tâm nguyện lành.',
  },
  {
    id: 'art-bodhi-sutra',
    accessionNo: 'LHT.2026.05',
    title: 'Lá Bồ Đề, Trang Kinh Giấy Dó Và Chuỗi Trầm',
    subject: 'Pháp khí & Kinh điển truyền thống',
    medium: 'Giấy dó khâu chỉ đỏ · Lá bồ đề · Gỗ trầm 108 hạt',
    lighting: 'Ánh sáng cửa sổ buổi sáng tự nhiên',
    image: IMAGES.bodhiCalligraphy,
    alt: 'Chiếc lá bồ đề vàng óng nằm cạnh quyển Tâm Kinh giấy dó và chuỗi tràng hạt gỗ trầm 108 hạt',
    aspect: '4/3',
    caption: 'Fig. 5 — Tĩnh vật kinh sách và chuỗi hạt 108 tượng trưng cho 108 phiền não được chuyển hóa.',
    contemplation:
      'Mỗi hạt chuỗi lần qua tay là một hơi thở tỉnh thức, giúp nối kết lời kinh với nhịp sống hiện tại.',
  },
  {
    id: 'art-lotus-dawn',
    accessionNo: 'LHT.2026.06',
    title: 'Hồ Liên Trì Lúc Bình Minh',
    subject: 'Hoa sen hồng và sen trắng soi bóng nước',
    medium: 'Phong cảnh thiên nhiên thiền viện',
    lighting: 'Rạng đông vàng nhạt phía chân trời',
    image: IMAGES.lotusDawn,
    alt: 'Toàn cảnh hồ sen rộng lớn lúc rạng đông với những đóa sen trắng hồng soi bóng xuống mặt nước tĩnh lặng',
    aspect: '16/9',
    caption: 'Fig. 6 — "Trong đầm gì đẹp bằng sen", biểu tượng thanh khiết của Phật tính trong mỗi con người.',
    contemplation:
      'Nhìn mặt nước soi bóng mây trời, ta nhận ra khi tâm lắng yên, vạn vật tự nhiên hiện rõ nguyên vẹn.',
  },
];
