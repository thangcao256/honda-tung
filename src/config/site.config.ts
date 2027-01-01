import type {
  ServiceGroupConfig,
  ServiceTaskConfig,
  VehicleFilter,
  VehicleType,
} from './services.config';
import { SERVICE_GROUPS_CONFIG } from './services.config';

export type {
  ServiceGroupConfig,
  ServiceTaskConfig,
  VehicleFilter,
  VehicleType,
};
export { SERVICE_GROUPS_CONFIG };

export type Locale = 'vi' | 'en';

export type WorkshopAssetId =
  | 'hero-workshop'
  | 'workshop-parts-bench'
  | 'workshop-service-bay';

export interface AssetGeometry {
  id: WorkshopAssetId;
  slug: string;
  originalFile: string;
  width: number;
  height: number;
  widths: readonly number[];
  objectPosition: {
    mobile: string;
    desktop: string;
  };
}

export interface LocalizedAssetCopy {
  title: string;
  caption: string;
}

export type ResponsiveImageAsset = AssetGeometry & LocalizedAssetCopy;

export interface EquipmentGeometry {
  id: string;
  assetId: WorkshopAssetId;
  imageSlug: string;
  hotspot: {
    x: number;
    y: number;
  };
}

export interface LocalizedEquipmentCopy {
  name: string;
  note: string;
}

export type EquipmentItem = EquipmentGeometry & LocalizedEquipmentCopy;

export interface WorkingHourRow {
  days: string;
  hours: string;
  statusNote?: string;
}

export interface PhoneContact {
  display: string;
  telHref: string;
  zaloUrl: string;
}

export interface LocalizedSiteContent {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageGroupLabel: string;
    zoomImagePrefix: string;
    closeLightboxLabel: string;
    prevImageLabel: string;
    nextImageLabel: string;
    equipmentListboxLabel: string;
    zoomEquipmentPrefix: string;
    mapIframeTitle: string;
    floatingZaloLabel: string;
    floatingTopLabel: string;
    switchToDarkLabel: string;
    switchToLightLabel: string;
  };
  brand: {
    shortName: string;
    fullName: string;
    headerSubtitle: string;
    illustrativeNotice: string;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    ariaLabel: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  about: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    paragraphs: string[];
    principles: Array<{
      code: string;
      title: string;
      description: string;
    }>;
    assetId: WorkshopAssetId;
  };
  services: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    intro: string;
    searchPlaceholder: string;
    clearSearchLabel: string;
    vehicleLabels: Record<VehicleFilter, string>;
    vehicleFilterAriaLabel: string;
    compatibleLabel: string;
    itemCountSuffix: string;
    viewDetailsLabel: string;
    searchMatchPrefix: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFiltersLabel: string;
    note: string;
    modal: {
      closeLabel: string;
      vehicleFilterLabel: string;
      itemsHeading: string;
      noItemsForVehicle: string;
      disclaimer: string;
      contactCta: string;
    };
  };
  gallery: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    intro: string;
    expandLabel: string;
    illustrativeCaption: string;
    equipmentHeadingEyebrow: string;
    equipmentHeadingTitle: string;
    assets: Record<WorkshopAssetId, LocalizedAssetCopy>;
    equipment: Record<string, LocalizedEquipmentCopy>;
  };
  contact: {
    sectionIndex: string;
    sectionLabel: string;
    headline: string;
    placeholderNotice: string;
    workingHoursTitle: string;
    workingHours: WorkingHourRow[];
    address: {
      label: string;
      value: string;
      coordinatesLabel: string;
      directionHint: string;
      openMapLabel: string;
    };
    phone: {
      label: string;
      callButtonLabel: string;
      zaloButtonLabel: string;
      zaloPickerTitle: string;
    };
  };
  footer: {
    note: string;
    copyrightHolder: string;
    backToTop: string;
    quickLinksTitle: string;
    contactTitle: string;
    hoursTitle: string;
    mapLinkLabel: string;
    adminLabel: string;
  };
}

export const SHARED_SITE_CONFIG = {
  assets: {
    'hero-workshop': {
      id: 'hero-workshop',
      slug: 'hero-workshop',
      originalFile: 'Gemini_Generated_Image_eb8a9d2c58a8bcec.png',
      width: 2688,
      height: 1512,
      widths: [640, 1024, 1600, 2400],
      objectPosition: {
        mobile: '50% 64%',
        desktop: '50% 60%',
      },
    },
    'workshop-service-bay': {
      id: 'workshop-service-bay',
      slug: 'workshop-service-bay',
      originalFile: 'Gemini_Generated_Image_9f6217ec48f8f348 (1).png',
      width: 2304,
      height: 1728,
      widths: [640, 1024, 1600, 2304],
      objectPosition: {
        mobile: '54% 58%',
        desktop: '50% 55%',
      },
    },
    'workshop-parts-bench': {
      id: 'workshop-parts-bench',
      slug: 'workshop-parts-bench',
      originalFile: 'Gemini_Generated_Image_9f6217ec48f8f348.png',
      width: 2304,
      height: 1728,
      widths: [640, 1024, 1600, 2304],
      objectPosition: {
        mobile: '52% 56%',
        desktop: '50% 55%',
      },
    },
  } satisfies Record<WorkshopAssetId, AssetGeometry>,
  equipmentGeometry: [
    { id: 'EQ_01', assetId: 'workshop-service-bay', imageSlug: 'eq-01-tire-changer', hotspot: { x: 41, y: 63 } },
    { id: 'EQ_02', assetId: 'workshop-parts-bench', imageSlug: 'eq-02-air-compressor', hotspot: { x: 17, y: 75 } },
    { id: 'EQ_03', assetId: 'workshop-parts-bench', imageSlug: 'eq-03-welding-machine', hotspot: { x: 7, y: 49 } },
    { id: 'EQ_04', assetId: 'workshop-parts-bench', imageSlug: 'eq-04-bench-vise', hotspot: { x: 81, y: 60 } },
    { id: 'EQ_05', assetId: 'workshop-parts-bench', imageSlug: 'eq-05-tool-trolley', hotspot: { x: 39, y: 66 } },
    { id: 'EQ_06', assetId: 'workshop-parts-bench', imageSlug: 'eq-06-workbench', hotspot: { x: 89, y: 72 } },
    { id: 'EQ_07', assetId: 'workshop-service-bay', imageSlug: 'eq-07-air-hose', hotspot: { x: 31, y: 47 } },
    { id: 'EQ_08', assetId: 'workshop-service-bay', imageSlug: 'eq-08-repair-tools', hotspot: { x: 14, y: 52 } },
    { id: 'EQ_09', assetId: 'workshop-parts-bench', imageSlug: 'eq-09-tire-rack', hotspot: { x: 63, y: 23 } },
    { id: 'EQ_10', assetId: 'workshop-parts-bench', imageSlug: 'eq-10-spare-parts-cabinet', hotspot: { x: 61, y: 53 } },
    { id: 'EQ_11', assetId: 'workshop-parts-bench', imageSlug: 'eq-11-storage-rack', hotspot: { x: 31, y: 44 } },
    { id: 'EQ_12', assetId: 'hero-workshop', imageSlug: 'eq-12-tool-cabinet', hotspot: { x: 26, y: 63 } },
  ] satisfies EquipmentGeometry[],
  contact: {
    coordinates: '14.4247323° N, 109.0044439° E',
    mapUrl:
      'https://www.google.com/maps/place/HONDA+T%C3%99NG/@14.4247375,109.001869,17z/data=!3m1!4b1!4m6!3m5!1s0x3168cff8b02cccbb:0x7a52d9e8a46ff4a4!8m2!3d14.4247323!4d109.0044439!16s%2Fg%2F11cn5xdqh5?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3864.04208617138!2d109.00186897507176!3d14.424737481357825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3168cff8b02cccbb%3A0x7a52d9e8a46ff4a4!2sHONDA%20T%C3%99NG!5e0!3m2!1svi!2s!4v1798776303210!5m2!1svi!2s',
    phones: [
      {
        display: '0988 189 872',
        telHref: 'tel:0988189872',
        zaloUrl: 'https://zalo.me/0988189872',
      },
      {
        display: '0919 37 66 83',
        telHref: 'tel:0919376683',
        zaloUrl: 'https://zalo.me/0919376683',
      },
    ] satisfies PhoneContact[],
  },
} as const;

export const LOCALIZED_SITE_CONTENT: Record<Locale, LocalizedSiteContent> = {
  vi: {
    meta: {
      title: 'Cửa hàng Honda Tùng — Sửa chữa, Bảo dưỡng & Phụ tùng Xe máy',
      description:
        'Website giới thiệu không gian xưởng, dịch vụ sửa chữa, bảo dưỡng định kỳ, phụ tùng xe máy Honda tại 431 Trần Hưng Đạo, Phường Bồng Sơn, Tỉnh Gia Lai — Hotline/Zalo: 0988 189 872 / 0919 37 66 83.',
    },
    a11y: {
      skipToContent: 'Bỏ qua điều hướng, đi tới nội dung chính',
      mainNavLabel: 'Điều hướng chính',
      mobileNavLabel: 'Menu di động',
      openMenuLabel: 'Mở menu điều hướng',
      closeMenuLabel: 'Đóng menu điều hướng',
      languageGroupLabel: 'Chọn ngôn ngữ hiển thị',
      zoomImagePrefix: 'Phóng lớn ảnh',
      closeLightboxLabel: 'Đóng trình xem ảnh',
      prevImageLabel: 'Ảnh trước',
      nextImageLabel: 'Ảnh tiếp theo',
      equipmentListboxLabel: 'Danh sách 12 thiết bị xưởng',
      zoomEquipmentPrefix: 'Phóng lớn góc ảnh chứa',
      mapIframeTitle: 'Bản đồ Google Maps vị trí Cửa hàng HONDA TÙNG',
      floatingZaloLabel: 'Mở danh sách Zalo cửa hàng (0988 189 872 / 0919 37 66 83)',
      floatingTopLabel: 'Cuộn lên đầu trang',
      switchToDarkLabel: 'Chuyển sang chế độ tối',
      switchToLightLabel: 'Chuyển sang chế độ sáng',
    },
    brand: {
      shortName: 'Honda Tùng',
      fullName: 'Cửa hàng Honda Tùng',
      headerSubtitle: 'Sửa chữa & Phụ tùng Xe máy',
      illustrativeNotice:
        'Hình ảnh không gian trên website là bản dựng trực quan minh họa kiến trúc xưởng sửa chữa xe máy gia đình; cơ sở thực tế có thể điều chỉnh theo từng thời điểm.',
    },
    navigation: [
      { label: 'Giới thiệu', href: '#gioi-thieu' },
      { label: 'Dịch vụ', href: '#dich-vu' },
      { label: 'Không gian', href: '#khong-gian' },
      { label: 'Giờ làm việc & Liên hệ', href: '#lien-he' },
    ],
    hero: {
      ariaLabel: 'Giới thiệu tổng quan xưởng',
      eyebrow: 'Xưởng dịch vụ xe máy gia đình',
      headline: 'Sửa chữa, bảo dưỡng & phụ tùng xe máy Honda',
      subheadline:
        'Hai khoang kỹ thuật chuyên biệt, dụng cụ sắp xếp khoa học và phụ tùng thay thế rõ ràng cho các dòng xe số, xe tay côn và xe tay ga.',
      primaryCta: { label: 'Xem các dịch vụ', href: '#dich-vu' },
      secondaryCta: { label: 'Giờ làm việc & Bản đồ', href: '#lien-he' },
    },
    about: {
      sectionIndex: '01',
      sectionLabel: 'Giới thiệu xưởng',
      headline: 'Không gian sửa xe gia đình gọn gàng, làm kỹ từng chi tiết',
      paragraphs: [
        'Cửa hàng Honda Tùng hoạt động theo mô hình xưởng sửa chữa và thay thế phụ tùng xe máy gia đình, ưu tiên sự gọn gàng của khoang thao tác và sự rõ ràng khi trao đổi tình trạng xe với khách hàng.',
        'Từ tủ phụ tùng, dầu nhớt đến bàn cơ khí, máy nén khí và máy tháo lốp chuyên dụng, toàn bộ thiết bị được bố trí hợp lý quanh hai khoang SERVICE BAY để kiểm tra và bảo dưỡng xe thuận tiện.',
      ],
      principles: [
        {
          code: 'A1',
          title: 'Kiểm tra trực tiếp cùng chủ xe',
          description:
            'Trao đổi rõ hạng mục cần xử lý và phương án thay thế phụ tùng trước khi tiến hành tháo lắp.',
        },
        {
          code: 'A2',
          title: 'Khoang kỹ thuật phân tách rõ ràng',
          description:
            'Phân khu riêng giữa khoang tiếp nhận xe, khu vực tháo lốp, bảng dụng cụ cầm tay và tủ lưu trữ phụ tùng.',
        },
        {
          code: 'A3',
          title: 'Phụ tùng & dầu nhớt sắp xếp quy củ',
          description:
            'Dầu nhớt, lốp xe và vật tư tiêu hao phổ thông cho xe máy Honda được bảo quản khô ráo, dễ đối chiếu.',
        },
      ],
      assetId: 'workshop-parts-bench',
    },
    services: {
      sectionIndex: '02',
      sectionLabel: 'Dịch vụ của xưởng',
      headline: 'Danh mục sửa chữa & bảo dưỡng theo từng dòng xe',
      intro:
        'Chọn dòng xe hoặc tìm nhanh hạng mục bạn cần. Đây là phần giới thiệu thông tin dịch vụ — chi phí và khả năng tiếp nhận được trao đổi trực tiếp sau khi kiểm tra xe.',
      searchPlaceholder: 'Tìm hạng mục (vd: thay nhớt, dây curoa, phanh, lốp...)',
      clearSearchLabel: 'Xóa từ khóa tìm kiếm',
      vehicleLabels: {
        all: 'Tất cả',
        'xe-so': 'Xe số',
        'xe-tay-con': 'Xe tay côn',
        'xe-tay-ga': 'Xe tay ga',
      },
      vehicleFilterAriaLabel: 'Lọc dịch vụ theo dòng xe',
      compatibleLabel: 'Dòng xe phù hợp',
      itemCountSuffix: 'hạng mục phù hợp',
      viewDetailsLabel: 'Xem chi tiết',
      searchMatchPrefix: 'Khớp từ khóa:',
      emptyTitle: 'Không tìm thấy hạng mục phù hợp',
      emptyDesc:
        'Thử đổi sang bộ lọc "Tất cả" hoặc xóa từ khóa tìm kiếm để xem các nhóm dịch vụ đang mở.',
      resetFiltersLabel: 'Đặt lại bộ lọc',
      note: 'Danh mục chỉ hiển thị các nhóm và hạng mục đang bật trong cấu hình (src/config/services.config.ts), tự động ẩn các thao tác không đúng cấu tạo của dòng xe đã chọn.',
      modal: {
        closeLabel: 'Đóng chi tiết dịch vụ',
        vehicleFilterLabel: 'Lọc hạng mục theo dòng xe',
        itemsHeading: 'Danh sách hạng mục phù hợp',
        noItemsForVehicle: 'Không có hạng mục nào áp dụng cho dòng xe đang chọn trong nhóm này.',
        disclaimer:
          'Thông tin dùng để tham khảo phạm vi kỹ thuật, không tự động báo giá hay đặt lịch. Vui lòng liên hệ hoặc ghé trực tiếp cửa hàng để kiểm tra tình trạng thực tế của xe.',
        contactCta: 'Xem địa chỉ & Liên hệ',
      },
    },
    gallery: {
      sectionIndex: '03',
      sectionLabel: 'Không gian & Trang thiết bị',
      headline: 'Quan sát toàn bộ xưởng qua 3 góc nhìn kiến trúc',
      intro:
        'Chọn từng khung cảnh để xem phóng lớn hoặc chọn tên thiết bị bên dưới để xem vị trí máy móc trong không gian xưởng.',
      expandLabel: 'Xem lớn',
      illustrativeCaption:
        'Ghi chú: 3 khung ảnh dưới đây là bản dựng trực quan minh họa bố cục kiến trúc và thiết bị xưởng.',
      equipmentHeadingEyebrow: 'Trang thiết bị tại xưởng',
      equipmentHeadingTitle: 'Định vị nhanh thiết bị trong không gian thực tế',
      assets: {
        'hero-workshop': {
          title: 'Toàn cảnh mặt tiền & hai khoang Service Bay',
          caption:
            'Góc nhìn chính diện từ bên trong xưởng hướng ra cửa sắt xếp mặt phố, hai khoang kẻ vạch vàng tiếp nhận xe máy và hệ thống thiết bị hai bên tường.',
        },
        'workshop-service-bay': {
          title: 'Khoang kỹ thuật, máy tháo lốp & bảng dụng cụ',
          caption:
            'Khu vực bên phải với vạch Service Bay, máy tháo lốp chuyên dụng, cuộn dây hơi, hốc tường dầu nhớt và bảng pegboard dụng cụ cầm tay.',
        },
        'workshop-parts-bench': {
          title: 'Tủ phụ tùng, máy nén khí & bàn cơ khí',
          caption:
            'Khu vực bên trái gồm tủ gỗ 3 cánh kính đựng phụ tùng, kệ lốp trên cao, kho lốp phía sau, máy nén khí, máy hàn và bàn cơ khí gắn ê tô.',
        },
      },
      equipment: {
        EQ_01: {
          name: 'Máy tháo lốp',
          note: 'Tháo lắp vỏ xe số & tay ga nhanh gọn, bảo vệ vành mâm.',
        },
        EQ_02: {
          name: 'Máy nén khí',
          note: 'Cung cấp áp suất hơi ổn định cho súng bắn bu-lông, bơm lốp và vệ sinh.',
        },
        EQ_03: {
          name: 'Máy hàn',
          note: 'Hỗ trợ hàn, khắc phục các chi tiết khung sườn và pát giữ kim loại.',
        },
        EQ_04: {
          name: 'Ê tô cơ khí',
          note: 'Kẹp giữ chi tiết chắc chắn khi tháo lắp, căn chỉnh phụ tùng.',
        },
        EQ_05: {
          name: 'Xe đẩy dụng cụ',
          note: 'Di chuyển linh hoạt cờ lê, khay ốc và thiết bị điện tới sát vị trí sửa xe.',
        },
        EQ_06: {
          name: 'Bàn cơ khí',
          note: 'Bàn thép chịu lực phục vụ tháo rã và kiểm tra cụm chi tiết máy.',
        },
        EQ_07: {
          name: 'Dây hơi',
          note: 'Cuộn treo gọn trên vách tường gần máy tháo lốp để thao tác an toàn.',
        },
        EQ_08: {
          name: 'Bộ dụng cụ sửa chữa',
          note: 'Hệ thống cờ lê, tròng, kìm và tua vít sắp xếp theo kích cỡ trên bảng treo.',
        },
        EQ_09: {
          name: 'Kệ chứa lốp',
          note: 'Phân loại vỏ lốp mới theo cỡ và dòng xe, giữ khô ráo trên cao.',
        },
        EQ_10: {
          name: 'Tủ phụ tùng',
          note: 'Tủ gỗ 3 cánh kính bảo quản phụ tùng, dầu nhớt và linh kiện thay thế.',
        },
        EQ_11: {
          name: 'Kệ kho hàng',
          note: 'Khu lưu trữ lốp và vật tư dự phòng ở gian trong tách biệt khoang sửa.',
        },
        EQ_12: {
          name: 'Tủ dụng cụ',
          note: 'Hệ ngăn kéo kim loại phân loại đầu tuýp và dụng cụ chuyên dụng.',
        },
      },
    },
    contact: {
      sectionIndex: '04',
      sectionLabel: 'Thời gian làm việc & Liên hệ',
      headline: 'Ghé trực tiếp xưởng hoặc liên hệ trước khi mang xe tới',
      placeholderNotice:
        'Địa chỉ (431 Trần Hưng Đạo, Phường Bồng Sơn, Tỉnh Gia Lai), bản đồ Google Maps HONDA TÙNG và 2 số Hotline/Zalo (0988 189 872 · 0919 37 66 83) đã được xác nhận. Giờ mở cửa chi tiết có thể cập nhật thêm trong src/config/site.config.ts.',
      workingHoursTitle: 'Thời gian làm việc',
      workingHours: [
        {
          days: 'Thứ 2 – Thứ 7',
          hours: '[07:30 – 19:00 — Cập nhật giờ thực tế]',
          statusNote: 'Giờ mở cửa dự kiến',
        },
        {
          days: 'Chủ nhật',
          hours: '[08:00 – 17:00 — Cập nhật giờ thực tế]',
          statusNote: 'Cập nhật theo lịch tiệm',
        },
        {
          days: 'Ngày lễ / Nghỉ đột xuất',
          hours: 'Gọi 0988 189 872 / 0919 37 66 83 trước khi qua',
        },
      ],
      address: {
        label: 'Địa chỉ & Bản đồ Google Maps',
        value: '431 Trần Hưng Đạo, Phường Bồng Sơn, Tỉnh Gia Lai',
        coordinatesLabel: 'Tọa độ Google Maps',
        directionHint: 'Nằm tại mặt tiền đường, có chỗ dựng xe thuận tiện trước cổng sắt xếp.',
        openMapLabel: 'Mở vị trí HONDA TÙNG trên Google Maps',
      },
      phone: {
        label: 'Hotline / Zalo',
        callButtonLabel: 'Gọi ngay',
        zaloButtonLabel: 'Nhắn Zalo',
        zaloPickerTitle: 'Chọn số Zalo liên hệ',
      },
    },
    footer: {
      note: 'Website giới thiệu không gian, thời gian làm việc và dịch vụ sửa chữa xe máy cho xe số, xe tay côn và xe tay ga.',
      copyrightHolder: 'Cửa hàng Honda Tùng',
      backToTop: 'Lên đầu trang',
      quickLinksTitle: 'Điều hướng',
      contactTitle: 'Địa chỉ & Liên hệ',
      hoursTitle: 'Giờ làm việc',
      mapLinkLabel: 'Chỉ đường Google Maps',
      adminLabel: 'Quản trị',
    },
  },
  en: {
    meta: {
      title: 'Honda Tung Workshop — Motorcycle Repair, Maintenance & Spare Parts',
      description:
        'Introduction website for Honda Tung family motorcycle repair workshop at 431 Trần Hưng Đạo, Bồng Sơn Ward, Gia Lai Province — Hotline/Zalo: 0988 189 872 / 0919 37 66 83.',
    },
    a11y: {
      skipToContent: 'Skip navigation and jump to main content',
      mainNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageGroupLabel: 'Select display language',
      zoomImagePrefix: 'Enlarge photo',
      closeLightboxLabel: 'Close image lightbox',
      prevImageLabel: 'Previous photo',
      nextImageLabel: 'Next photo',
      equipmentListboxLabel: 'List of 12 workshop equipment items',
      zoomEquipmentPrefix: 'Enlarge scene containing',
      mapIframeTitle: 'Google Maps location for HONDA TUNG Workshop',
      floatingZaloLabel: 'Choose workshop Zalo number (0988 189 872 / 0919 37 66 83)',
      floatingTopLabel: 'Scroll back to top',
      switchToDarkLabel: 'Switch to dark mode',
      switchToLightLabel: 'Switch to light mode',
    },
    brand: {
      shortName: 'Honda Tung',
      fullName: 'Honda Tung Workshop',
      headerSubtitle: 'Motorcycle Repair & Parts',
      illustrativeNotice:
        'Workshop imagery on this site consists of illustrative architectural renders of the family motorcycle workshop; the physical space may vary over time.',
    },
    navigation: [
      { label: 'About', href: '#gioi-thieu' },
      { label: 'Services', href: '#dich-vu' },
      { label: 'Environment', href: '#khong-gian' },
      { label: 'Hours & Contact', href: '#lien-he' },
    ],
    hero: {
      ariaLabel: 'Workshop overview',
      eyebrow: 'Family Motorcycle Service Workshop',
      headline: 'Honda motorcycle repair, maintenance & spare parts',
      subheadline:
        'Two dedicated service bays, well-organized hand and air tools, and clearly stored replacement parts for underbone, manual-clutch, and scooter models.',
      primaryCta: { label: 'Explore Services', href: '#dich-vu' },
      secondaryCta: { label: 'Opening Hours & Map', href: '#lien-he' },
    },
    about: {
      sectionIndex: '01',
      sectionLabel: 'About the Workshop',
      headline: 'An orderly family workshop focused on careful, transparent work',
      paragraphs: [
        'Honda Tung operates as a family-owned motorcycle repair and spare parts workshop, prioritizing tidy workbays and straightforward communication with every rider.',
        'From the glass-front parts cabinet and lubricants to the mechanical workbench, air compressor, and tire changer, every tool is arranged around two SERVICE BAY zones for smooth inspection and maintenance.',
      ],
      principles: [
        {
          code: 'A1',
          title: 'Direct inspection with the owner',
          description:
            'Every repair task and replacement part option is discussed clearly before disassembly begins.',
        },
        {
          code: 'A2',
          title: 'Dedicated workzones',
          description:
            'Clear separation between vehicle intake bays, tire-changing zone, hand-tool pegboard, and parts storage.',
        },
        {
          code: 'A3',
          title: 'Dry, organized parts & lubricants',
          description:
            'Motor oils, wrapped tires, and everyday Honda service consumables are neatly stored for easy verification.',
        },
      ],
      assetId: 'workshop-parts-bench',
    },
    services: {
      sectionIndex: '02',
      sectionLabel: 'Workshop Services',
      headline: 'Repair & maintenance catalog by motorcycle type',
      intro:
        'Filter by motorcycle architecture or search for specific tasks. This catalog is informational only — exact scope and costs are discussed directly after inspecting your bike.',
      searchPlaceholder: 'Search tasks (e.g. engine oil, belt, brake, tire...)',
      clearSearchLabel: 'Clear search query',
      vehicleLabels: {
        all: 'All types',
        'xe-so': 'Underbone',
        'xe-tay-con': 'Manual Clutch',
        'xe-tay-ga': 'Scooter',
      },
      vehicleFilterAriaLabel: 'Filter services by motorcycle type',
      compatibleLabel: 'Compatible models',
      itemCountSuffix: 'matching tasks',
      viewDetailsLabel: 'View details',
      searchMatchPrefix: 'Matched:',
      emptyTitle: 'No matching service items found',
      emptyDesc:
        'Try switching to "All types" or clearing your search query to browse available service groups.',
      resetFiltersLabel: 'Reset filters',
      note: 'Only service groups and tasks enabled in src/config/services.config.ts are shown, automatically filtered to match each motorcycle type.',
      modal: {
        closeLabel: 'Close service details',
        vehicleFilterLabel: 'Filter tasks by motorcycle type',
        itemsHeading: 'Applicable service tasks',
        noItemsForVehicle: 'No tasks in this group apply to the selected motorcycle type.',
        disclaimer:
          'This checklist outlines technical scope for reference only (no online booking or automated quoting). Please contact or visit the workshop for an in-person check.',
        contactCta: 'View Address & Contact',
      },
    },
    gallery: {
      sectionIndex: '03',
      sectionLabel: 'Workshop Environment & Equipment',
      headline: 'Inspect the workshop across 3 architectural views',
      intro:
        'Select any scene to open the full-screen lightbox, or pick a piece of equipment below to locate it inside the workshop.',
      expandLabel: 'Expand',
      illustrativeCaption:
        'Note: These three views are illustrative architectural visualizations of the workshop layout and equipment.',
      equipmentHeadingEyebrow: 'Workshop Equipment',
      equipmentHeadingTitle: 'Locate each piece of workshop equipment in context',
      assets: {
        'hero-workshop': {
          title: 'Front Entrance & Dual Service Bays',
          caption:
            'Symmetrical interior perspective looking out through the folding iron gate toward the street, framing both yellow-lined service bays and wall equipment.',
        },
        'workshop-service-bay': {
          title: 'Right Service Bay, Tire Changer & Tool Pegboard',
          caption:
            'Right-hand maintenance zone showing the Service Bay floor line, tire-changing machine, coiled air hoses, lubricant niche, and organized hand tools.',
        },
        'workshop-parts-bench': {
          title: 'Parts Cabinet, Air Compressor & Workbench',
          caption:
            'Left-hand equipment zone featuring the 3-door wooden glass parts cabinet, overhead tire rack, rear storage room, air compressor, welders, and bench vise.',
        },
      },
      equipment: {
        EQ_01: {
          name: 'Tire Changer',
          note: 'Mounts and demounts tube and tubeless motorcycle tires smoothly while protecting rims.',
        },
        EQ_02: {
          name: 'Air Compressor',
          note: 'Supplies steady compressed air for impact wrenches, tire inflation, and cleaning.',
        },
        EQ_03: {
          name: 'Welding Machine',
          note: 'Supports frame brackets and light metal structural repairs.',
        },
        EQ_04: {
          name: 'Bench Vise',
          note: 'Clamps components securely during disassembly and precision adjustments.',
        },
        EQ_05: {
          name: 'Tool Trolley',
          note: 'Rolling 3-tier cart bringing wrenches, fasteners, and diagnostics right beside the bike.',
        },
        EQ_06: {
          name: 'Mechanical Workbench',
          note: 'Heavy steel bench built for engine and assembly inspection work.',
        },
        EQ_07: {
          name: 'Air Hose',
          note: 'Coiled neatly next to the tire changer for safe, clutter-free pneumatic reach.',
        },
        EQ_08: {
          name: 'Repair Tool Set',
          note: 'Wrenches, pliers, and screwdrivers arranged by size on a perforated tool board.',
        },
        EQ_09: {
          name: 'Tire Rack',
          note: 'Stores new motorcycle tires by size and model in dry overhead racking.',
        },
        EQ_10: {
          name: 'Spare Parts Cabinet',
          note: 'Three-door glass wooden cabinet housing lubricants, seals, and spare components.',
        },
        EQ_11: {
          name: 'Storage Rack',
          note: 'Secondary metal racking for bulk tire and parts stock separated from active bays.',
        },
        EQ_12: {
          name: 'Tool Cabinet',
          note: 'Multi-drawer steel cabinet organizing sockets and specialty service tools.',
        },
      },
    },
    contact: {
      sectionIndex: '04',
      sectionLabel: 'Opening Hours & Contact',
      headline: 'Visit the workshop directly or call ahead before stopping by',
      placeholderNotice:
        'Address (431 Trần Hưng Đạo, Bồng Sơn Ward, Gia Lai Province), Google Maps embed, and both Hotline/Zalo numbers (0988 189 872 · 0919 37 66 83) are verified. Exact opening hours can be adjusted in src/config/site.config.ts.',
      workingHoursTitle: 'Opening Hours',
      workingHours: [
        {
          days: 'Monday – Saturday',
          hours: '[07:30 – 19:00 — Update actual hours]',
          statusNote: 'Placeholder schedule',
        },
        {
          days: 'Sunday',
          hours: '[08:00 – 17:00 — Update actual hours]',
          statusNote: 'Update per shop schedule',
        },
        {
          days: 'Public Holidays',
          hours: 'Call 0988 189 872 / 0919 37 66 83 before visiting',
        },
      ],
      address: {
        label: 'Address & Google Maps',
        value: '431 Trần Hưng Đạo, Bồng Sơn Ward, Gia Lai Province',
        coordinatesLabel: 'Google Maps Coordinates',
        directionHint: 'Street-front workshop with convenient space to pull up right outside the folding gate.',
        openMapLabel: 'Open HONDA TUNG on Google Maps',
      },
      phone: {
        label: 'Hotline / Zalo',
        callButtonLabel: 'Call now',
        zaloButtonLabel: 'Message on Zalo',
        zaloPickerTitle: 'Select Zalo contact',
      },
    },
    footer: {
      note: 'Workshop introduction website presenting environment, opening hours, and repair services for underbone, manual-clutch, and scooter motorcycles.',
      copyrightHolder: 'Honda Tung Workshop',
      backToTop: 'Back to top',
      quickLinksTitle: 'Navigation',
      contactTitle: 'Address & Contact',
      hoursTitle: 'Opening Hours',
      mapLinkLabel: 'Directions on Google Maps',
      adminLabel: 'Admin',
    },
  },
};

export function getSiteContent(locale: Locale) {
  const copy = LOCALIZED_SITE_CONTENT[locale];

  const assets = {
    'hero-workshop': {
      ...SHARED_SITE_CONFIG.assets['hero-workshop'],
      ...copy.gallery.assets['hero-workshop'],
    },
    'workshop-service-bay': {
      ...SHARED_SITE_CONFIG.assets['workshop-service-bay'],
      ...copy.gallery.assets['workshop-service-bay'],
    },
    'workshop-parts-bench': {
      ...SHARED_SITE_CONFIG.assets['workshop-parts-bench'],
      ...copy.gallery.assets['workshop-parts-bench'],
    },
  } satisfies Record<WorkshopAssetId, ResponsiveImageAsset>;

  const equipment: EquipmentItem[] = SHARED_SITE_CONFIG.equipmentGeometry.map((geo) => ({
    ...geo,
    ...copy.gallery.equipment[geo.id],
  }));

  return {
    locale,
    shared: SHARED_SITE_CONFIG,
    copy,
    assets,
    equipment,
    serviceGroups: SERVICE_GROUPS_CONFIG,
  };
}
