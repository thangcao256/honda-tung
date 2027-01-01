export type VehicleType = 'xe-so' | 'xe-tay-con' | 'xe-tay-ga';
export type VehicleFilter = 'all' | VehicleType;

export type WorkshopImageId =
  | 'hero-workshop'
  | 'workshop-parts-bench'
  | 'workshop-service-bay';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ServiceTaskConfig {
  id: string;
  enabled: boolean;
  label: LocalizedText;
  vehicleTypes: VehicleType[];
  conditionNote?: LocalizedText;
}

export interface ServiceGroupConfig {
  code: string;
  enabled: boolean;
  titleVi: string;
  titleEn: string;
  shortDesc: LocalizedText;
  assetId: WorkshopImageId;
  imageFocalPosition: string;
  items: ServiceTaskConfig[];
}

const ALL_VEHICLES: VehicleType[] = ['xe-so', 'xe-tay-con', 'xe-tay-ga'];
const CHAIN_VEHICLES: VehicleType[] = ['xe-so', 'xe-tay-con'];
const CLUTCH_VEHICLES: VehicleType[] = ['xe-tay-con'];
const SCOOTER_VEHICLES: VehicleType[] = ['xe-tay-ga'];

/**
 * Cấu hình bật/tắt tập trung cho từng nhóm dịch vụ và từng hạng mục sửa chữa.
 * - Đặt `enabled: false` cho các nhóm/hạng mục cửa hàng chưa tiếp nhận hoặc cần xác nhận thiết bị chuyên dụng.
 * - `vehicleTypes` đảm bảo chỉ hiển thị hạng mục phù hợp với cấu tạo thực tế của Xe số, Xe tay côn và Xe tay ga.
 */
export const SERVICE_GROUPS_CONFIG: ServiceGroupConfig[] = [
  {
    code: 'SV_01',
    enabled: true,
    titleVi: 'Thay dầu nhớt và dung dịch',
    titleEn: 'Oil & Fluid Service',
    shortDesc: {
      vi: 'Thay mới và bổ sung các loại dầu nhớt, dung dịch vận hành phù hợp cho từng kết cấu động cơ và truyền động.',
      en: 'Replacement and servicing of engine oil, scooter gear oil, brake fluid, coolant, and fork oil matched to each bike.',
    },
    assetId: 'workshop-parts-bench',
    imageFocalPosition: '58% 48%',
    items: [
      {
        id: 'sv01_01',
        enabled: true,
        label: { vi: 'Thay nhớt động cơ', en: 'Engine oil change' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv01_02',
        enabled: true,
        label: { vi: 'Thay nhớt láp', en: 'Final-drive gear oil change' },
        vehicleTypes: SCOOTER_VEHICLES,
        conditionNote: { vi: 'Cấu tạo hộp số láp xe tay ga', en: 'For scooter final-drive gearboxes' },
      },
      {
        id: 'sv01_03',
        enabled: true,
        label: { vi: 'Thay lọc nhớt', en: 'Oil filter replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe có lọc nhớt rời', en: 'For models with replaceable oil filter' },
      },
      {
        id: 'sv01_04',
        enabled: true,
        label: { vi: 'Thay dầu phanh', en: 'Brake fluid replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe sử dụng phanh đĩa thủy lực', en: 'For hydraulic disc brake systems' },
      },
      {
        id: 'sv01_05',
        enabled: true,
        label: { vi: 'Thay nước làm mát', en: 'Coolant replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe làm mát bằng dung dịch', en: 'For liquid-cooled models' },
      },
      {
        id: 'sv01_06',
        enabled: true,
        label: { vi: 'Thay dầu phuộc', en: 'Fork oil replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv01_07',
        enabled: false,
        label: { vi: 'Súc rửa động cơ', en: 'Engine flush service' },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_02',
    enabled: true,
    titleVi: 'Sửa chữa lốp và bánh xe',
    titleEn: 'Tire & Wheel Service',
    shortDesc: {
      vi: 'Vá, thay săm lốp bằng máy tháo lốp chuyên dụng và xử lý bạc đạn, vành niềng cho xe bánh căm lẫn bánh mâm.',
      en: 'Tube and tubeless tire patching, tire machine mounting, wheel bearings, and spoke/rim servicing.',
    },
    assetId: 'workshop-service-bay',
    imageFocalPosition: '36% 62%',
    items: [
      {
        id: 'sv02_01',
        enabled: true,
        label: { vi: 'Vá săm xe', en: 'Inner tube puncture repair' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng bánh xe sử dụng săm', en: 'For tube-type wheel setups' },
      },
      {
        id: 'sv02_02',
        enabled: true,
        label: { vi: 'Vá lốp không săm', en: 'Tubeless tire repair' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe sử dụng vỏ không ruột', en: 'For tubeless tires' },
      },
      {
        id: 'sv02_03',
        enabled: true,
        label: { vi: 'Thay săm xe', en: 'Inner tube replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng bánh xe sử dụng săm', en: 'For tube-type wheel setups' },
      },
      {
        id: 'sv02_04',
        enabled: true,
        label: { vi: 'Thay lốp xe', en: 'Tire replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv02_05',
        enabled: true,
        label: { vi: 'Thay van bánh xe', en: 'Wheel valve replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng van lốp không săm', en: 'For tubeless valve stems' },
      },
      {
        id: 'sv02_06',
        enabled: true,
        label: { vi: 'Bơm hơi và kiểm tra áp suất lốp', en: 'Tire inflation & pressure check' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv02_07',
        enabled: true,
        label: { vi: 'Thay bạc đạn bánh xe', en: 'Wheel bearing replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv02_08',
        enabled: true,
        label: { vi: 'Thay căm xe', en: 'Wheel spoke replacement' },
        vehicleTypes: CHAIN_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe sử dụng vành nan hoa (bánh căm)', en: 'For spoked wheels' },
      },
      {
        id: 'sv02_09',
        enabled: true,
        label: { vi: 'Cân chỉnh niềng xe', en: 'Spoked rim truing' },
        vehicleTypes: CHAIN_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe sử dụng vành nan hoa (bánh căm)', en: 'For spoked wheels' },
      },
      {
        id: 'sv02_10',
        enabled: true,
        label: { vi: 'Thay mâm, vành xe', en: 'Alloy wheel / rim replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv02_11',
        enabled: false,
        label: { vi: 'Cân bằng bánh xe', en: 'Wheel balancing' },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_03',
    enabled: true,
    titleVi: 'Bảo dưỡng hệ thống phanh',
    titleEn: 'Brake Service',
    shortDesc: {
      vi: 'Kiểm tra, vệ sinh và thay thế các chi tiết phanh đĩa thủy lực hoặc phanh đùm cơ khí nhằm đảm bảo độ bám an toàn.',
      en: 'Inspection, cleaning, and replacement for hydraulic disc and mechanical drum brake components.',
    },
    assetId: 'workshop-service-bay',
    imageFocalPosition: '68% 68%',
    items: [
      {
        id: 'sv03_01',
        enabled: true,
        label: { vi: 'Thay má phanh đĩa', en: 'Disc brake pad replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng bánh trang bị phanh đĩa', en: 'For disc-brake wheels' },
      },
      {
        id: 'sv03_02',
        enabled: true,
        label: { vi: 'Thay bố thắng đùm', en: 'Drum brake shoe replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng bánh trang bị phanh đùm', en: 'For drum-brake wheels' },
      },
      {
        id: 'sv03_03',
        enabled: true,
        label: { vi: 'Thay đĩa phanh', en: 'Brake rotor replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng bánh trang bị phanh đĩa', en: 'For disc-brake wheels' },
      },
      {
        id: 'sv03_04',
        enabled: true,
        label: { vi: 'Vệ sinh và sửa chữa heo dầu', en: 'Brake caliper cleaning & repair' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng hệ thống phanh đĩa thủy lực', en: 'For hydraulic disc calipers' },
      },
      {
        id: 'sv03_05',
        enabled: true,
        label: { vi: 'Thay dây thắng', en: 'Brake cable replacement' },
        vehicleTypes: ['xe-so', 'xe-tay-ga'],
        conditionNote: { vi: 'Áp dụng xe dùng phanh kéo dây cáp', en: 'For cable-actuated brakes' },
      },
      {
        id: 'sv03_06',
        enabled: true,
        label: { vi: 'Thay dây dầu phanh', en: 'Hydraulic brake hose replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng hệ thống phanh thủy lực', en: 'For hydraulic brake systems' },
      },
      {
        id: 'sv03_07',
        enabled: true,
        label: { vi: 'Thay cùm phanh', en: 'Brake master cylinder / lever replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv03_08',
        enabled: true,
        label: { vi: 'Điều chỉnh phanh trước và sau', en: 'Front & rear brake adjustment' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv03_09',
        enabled: false,
        label: { vi: 'Kiểm tra hệ thống ABS', en: 'ABS system inspection' },
        vehicleTypes: ['xe-tay-con', 'xe-tay-ga'],
        conditionNote: { vi: 'Chỉ áp dụng xe có trang bị ABS', en: 'For ABS-equipped models only' },
      },
    ],
  },
  {
    code: 'SV_04',
    enabled: true,
    titleVi: 'Bảo dưỡng hệ thống truyền động',
    titleEn: 'Transmission Service',
    shortDesc: {
      vi: 'Chăm sóc nhông sên dĩa, ly hợp trên xe số – xe tay côn hoặc bảo dưỡng bộ nồi CVT, dây curoa trên xe tay ga.',
      en: 'Chain, sprocket, and clutch servicing for underbones/manual bikes, or CVT belt and roller servicing for scooters.',
    },
    assetId: 'workshop-service-bay',
    imageFocalPosition: '18% 52%',
    items: [
      {
        id: 'sv04_01',
        enabled: true,
        label: { vi: 'Thay nhông sên dĩa', en: 'Chain & sprocket set replacement' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_02',
        enabled: true,
        label: { vi: 'Vệ sinh và bôi trơn sên', en: 'Drive chain cleaning & lubrication' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_03',
        enabled: true,
        label: { vi: 'Tăng chỉnh sên', en: 'Drive chain tension adjustment' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_04',
        enabled: true,
        label: { vi: 'Thay bố nồi', en: 'Clutch friction plate / shoe replacement' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_05',
        enabled: true,
        label: { vi: 'Thay lá côn', en: 'Clutch plate replacement' },
        vehicleTypes: CLUTCH_VEHICLES,
      },
      {
        id: 'sv04_06',
        enabled: true,
        label: { vi: 'Thay lò xo nồi', en: 'Clutch spring replacement' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_07',
        enabled: true,
        label: { vi: 'Thay dây côn', en: 'Clutch cable replacement' },
        vehicleTypes: CLUTCH_VEHICLES,
      },
      {
        id: 'sv04_08',
        enabled: true,
        label: { vi: 'Căn chỉnh bộ ly hợp', en: 'Clutch free-play & engagement adjustment' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_09',
        enabled: true,
        label: { vi: 'Sửa chữa hộp số', en: 'Gearbox inspection & repair' },
        vehicleTypes: CHAIN_VEHICLES,
      },
      {
        id: 'sv04_10',
        enabled: true,
        label: { vi: 'Vệ sinh bộ nồi', en: 'CVT clutch & variator cleaning' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_11',
        enabled: true,
        label: { vi: 'Bảo dưỡng hệ truyền động CVT', en: 'CVT transmission maintenance' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_12',
        enabled: true,
        label: { vi: 'Thay dây curoa', en: 'CVT drive belt replacement' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_13',
        enabled: true,
        label: { vi: 'Thay bi nồi', en: 'Variator roller weight replacement' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_14',
        enabled: true,
        label: { vi: 'Thay bố ba càng', en: 'Centrifugal clutch shoe replacement' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_15',
        enabled: true,
        label: { vi: 'Thay chuông nồi', en: 'Clutch bell replacement' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_16',
        enabled: true,
        label: { vi: 'Thay puly trước và sau', en: 'Front & rear CVT pulley replacement' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_17',
        enabled: true,
        label: { vi: 'Sửa chữa hộp số láp', en: 'Final-drive reduction gearbox repair' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
      {
        id: 'sv04_18',
        enabled: true,
        label: { vi: 'Khắc phục tình trạng rung giật khi tăng ga', en: 'Fix low-speed CVT shudder on acceleration' },
        vehicleTypes: SCOOTER_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_05',
    enabled: true,
    titleVi: 'Sửa chữa và đại tu động cơ',
    titleEn: 'Engine Repair & Overhaul',
    shortDesc: {
      vi: 'Kiểm tra, khắc phục hiện tượng hao nhớt, rò rỉ dầu, máy yếu hoặc tiếng kêu bất thường và xử lý phần cơ động cơ.',
      en: 'Top-end and mechanical engine diagnosis, valve clearance adjustment, gasket sealing, and engine rebuilding.',
    },
    assetId: 'workshop-parts-bench',
    imageFocalPosition: '80% 62%',
    items: [
      {
        id: 'sv05_01',
        enabled: true,
        label: { vi: 'Kiểm tra và sửa chữa động cơ', en: 'Engine inspection & repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_02',
        enabled: true,
        label: { vi: 'Làm đầu bò', en: 'Cylinder head servicing' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_03',
        enabled: true,
        label: { vi: 'Căn chỉnh khe hở xupáp', en: 'Valve clearance adjustment' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_04',
        enabled: true,
        label: { vi: 'Thay xupáp', en: 'Intake & exhaust valve replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_05',
        enabled: true,
        label: { vi: 'Thay piston và xéc-măng', en: 'Piston & piston ring replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_06',
        enabled: true,
        label: { vi: 'Thay xi lanh', en: 'Cylinder block replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_07',
        enabled: false,
        label: { vi: 'Xoáy nòng', en: 'Cylinder boring & honing' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_08',
        enabled: true,
        label: { vi: 'Thay sên cam', en: 'Cam timing chain replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_09',
        enabled: true,
        label: { vi: 'Thay tăng cam', en: 'Cam chain tensioner replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_10',
        enabled: true,
        label: { vi: 'Thay bạc đạn động cơ', en: 'Engine bearing replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_11',
        enabled: false,
        label: { vi: 'Ép dên và sửa chữa trục khuỷu', en: 'Crankshaft pressing & rebuild' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_12',
        enabled: true,
        label: { vi: 'Thay ron, phớt động cơ', en: 'Engine gasket & oil seal replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_13',
        enabled: true,
        label: { vi: 'Xử lý rò rỉ dầu nhớt', en: 'Engine oil leak repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_14',
        enabled: true,
        label: { vi: 'Đại tu động cơ', en: 'Full engine overhaul' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv05_15',
        enabled: true,
        label: {
          vi: 'Khắc phục tình trạng xe yếu, hao nhớt, khó khởi động và tiếng máy bất thường',
          en: 'Diagnose power loss, oil consumption, hard starting & abnormal noise',
        },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_06',
    enabled: true,
    titleVi: 'Bảo dưỡng hệ thống nhiên liệu',
    titleEn: 'Fuel & Air Intake Service',
    shortDesc: {
      vi: 'Vệ sinh bình xăng con hoặc kim phun – họng ga FI, thay lọc gió và kiểm tra nguyên nhân hao xăng.',
      en: 'Carburetor or FI injector and throttle-body servicing, air/fuel filter replacement, and fuel-economy inspection.',
    },
    assetId: 'workshop-service-bay',
    imageFocalPosition: '42% 36%',
    items: [
      {
        id: 'sv06_01',
        enabled: true,
        label: { vi: 'Vệ sinh bình xăng con', en: 'Carburetor cleaning' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe dùng bộ chế hòa khí', en: 'For carbureted models' },
      },
      {
        id: 'sv06_02',
        enabled: true,
        label: { vi: 'Căn chỉnh bình xăng con', en: 'Carburetor air-fuel & idle tuning' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe dùng bộ chế hòa khí', en: 'For carbureted models' },
      },
      {
        id: 'sv06_03',
        enabled: true,
        label: { vi: 'Vệ sinh kim phun FI', en: 'Electronic fuel injector (FI) cleaning' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe phun xăng điện tử FI', en: 'For FI fuel-injected models' },
      },
      {
        id: 'sv06_04',
        enabled: true,
        label: { vi: 'Vệ sinh họng ga', en: 'Throttle body cleaning' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe phun xăng điện tử FI', en: 'For FI fuel-injected models' },
      },
      {
        id: 'sv06_05',
        enabled: true,
        label: { vi: 'Vệ sinh và thay lọc gió', en: 'Air filter cleaning & replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv06_06',
        enabled: true,
        label: { vi: 'Thay lọc xăng', en: 'Fuel filter replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv06_07',
        enabled: true,
        label: { vi: 'Thay bơm xăng', en: 'Fuel pump replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe phun xăng điện tử FI', en: 'For FI fuel-injected models' },
      },
      {
        id: 'sv06_08',
        enabled: true,
        label: { vi: 'Sửa chữa hệ thống cấp nhiên liệu', en: 'Fuel delivery line repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv06_09',
        enabled: true,
        label: { vi: 'Kiểm tra nguyên nhân hao xăng', en: 'Excessive fuel consumption diagnosis' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv06_10',
        enabled: true,
        label: { vi: 'Vệ sinh và sửa chữa hệ thống ống xả', en: 'Exhaust system cleaning & repair' },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_07',
    enabled: true,
    titleVi: 'Sửa chữa điện và ắc quy',
    titleEn: 'Electrical & Battery Service',
    shortDesc: {
      vi: 'Sạc và thay ắc quy, xử lý hệ thống đề, đánh lửa, sạc bình, dây điện, đèn chiếu sáng và tín hiệu.',
      en: 'Battery testing and charging, starter, ignition, charging circuit, wiring harness, lighting, and lock repair.',
    },
    assetId: 'workshop-service-bay',
    imageFocalPosition: '14% 78%',
    items: [
      {
        id: 'sv07_01',
        enabled: true,
        label: { vi: 'Kiểm tra, sạc và thay ắc quy', en: 'Battery testing, charging & replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_02',
        enabled: true,
        label: { vi: 'Thay bugi', en: 'Spark plug replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_03',
        enabled: true,
        label: { vi: 'Thay mô-bin sườn', en: 'Ignition coil replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_04',
        enabled: true,
        label: { vi: 'Sửa chữa hệ thống đánh lửa', en: 'Ignition system repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_05',
        enabled: true,
        label: { vi: 'Sửa chữa bộ đề', en: 'Starter motor repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_06',
        enabled: true,
        label: { vi: 'Thay rơ-le đề', en: 'Starter relay replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_07',
        enabled: true,
        label: { vi: 'Sửa chữa hệ thống sạc', en: 'Charging system repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_08',
        enabled: true,
        label: { vi: 'Kiểm tra và thay IC', en: 'CDI / IC unit inspection & replacement' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe dùng IC đánh lửa', en: 'For CDI-equipped models' },
      },
      {
        id: 'sv07_09',
        enabled: true,
        label: { vi: 'Kiểm tra bộ chỉnh lưu', en: 'Regulator / rectifier inspection' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_10',
        enabled: false,
        label: { vi: 'Kiểm tra ECU', en: 'ECU diagnostics' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe phun xăng điện tử FI', en: 'For FI models' },
      },
      {
        id: 'sv07_11',
        enabled: false,
        label: { vi: 'Chẩn đoán lỗi FI', en: 'FI fault code diagnostics' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe phun xăng điện tử FI', en: 'For FI models' },
      },
      {
        id: 'sv07_12',
        enabled: true,
        label: { vi: 'Kiểm tra cảm biến', en: 'Sensor inspection' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe có cảm biến điện tử', en: 'For sensor-equipped models' },
      },
      {
        id: 'sv07_13',
        enabled: true,
        label: { vi: 'Sửa chữa hệ thống dây điện', en: 'Wiring harness repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_14',
        enabled: true,
        label: { vi: 'Thay cầu chì', en: 'Fuse replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_15',
        enabled: true,
        label: { vi: 'Sửa chữa đèn pha, đèn hậu và xi nhan', en: 'Headlight, taillight & turn-signal repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_16',
        enabled: true,
        label: { vi: 'Sửa chữa còi xe', en: 'Horn repair & replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_17',
        enabled: true,
        label: { vi: 'Sửa chữa đồng hồ xe', en: 'Speedometer / instrument cluster repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv07_18',
        enabled: true,
        label: { vi: 'Sửa chữa khóa điện và Smartkey', en: 'Ignition lock & Smartkey servicing' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Smartkey áp dụng xe có khóa thông minh', en: 'Smartkey applies to equipped models' },
      },
    ],
  },
  {
    code: 'SV_08',
    enabled: true,
    titleVi: 'Bảo dưỡng phuộc và cổ lái',
    titleEn: 'Suspension & Steering Service',
    shortDesc: {
      vi: 'Xử lý phuộc trước sau bị chảy dầu, thay phớt, chén cổ và khắc phục tình trạng rung lắc tay lái.',
      en: 'Front fork seal and oil servicing, steering stem bearing replacement, and handling stability adjustments.',
    },
    assetId: 'hero-workshop',
    imageFocalPosition: '50% 62%',
    items: [
      {
        id: 'sv08_01',
        enabled: true,
        label: { vi: 'Bảo dưỡng phuộc trước', en: 'Front fork maintenance' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_02',
        enabled: true,
        label: { vi: 'Thay dầu phuộc', en: 'Fork oil replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_03',
        enabled: true,
        label: { vi: 'Thay phớt phuộc', en: 'Fork oil seal replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_04',
        enabled: true,
        label: { vi: 'Thay phuộc trước và sau', en: 'Front & rear shock absorber replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_05',
        enabled: true,
        label: { vi: 'Sửa chữa phuộc bị chảy dầu', en: 'Leaking fork & shock repair' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_06',
        enabled: true,
        label: { vi: 'Thay chén cổ', en: 'Steering stem race replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_07',
        enabled: true,
        label: { vi: 'Căn chỉnh cổ lái', en: 'Steering stem adjustment' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_08',
        enabled: true,
        label: { vi: 'Thay bạc đạn cổ lái', en: 'Steering head bearing replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_09',
        enabled: true,
        label: { vi: 'Thay cao su giảm chấn', en: 'Damper bushing / rubber mount replacement' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_10',
        enabled: true,
        label: { vi: 'Căn chỉnh tay lái', en: 'Handlebar alignment adjustment' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_11',
        enabled: true,
        label: { vi: 'Xử lý tình trạng xe rung lắc', en: 'Chassis vibration & wobble troubleshooting' },
        vehicleTypes: ALL_VEHICLES,
      },
      {
        id: 'sv08_12',
        enabled: true,
        label: { vi: 'Kiểm tra khung sườn sau va chạm', en: 'Post-impact frame alignment inspection' },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_09',
    enabled: false,
    titleVi: 'Tân trang và phục hồi xe',
    titleEn: 'Motorcycle Restoration & Refurbishment',
    shortDesc: {
      vi: 'Thay dàn áo, tem xe, bọc yên và phục hồi chi tiết ngoại hình cho xe đã sử dụng lâu năm.',
      en: 'Body panel replacement, decals, seat reupholstery, and exterior restoration for aging motorcycles.',
    },
    assetId: 'hero-workshop',
    imageFocalPosition: '44% 60%',
    items: [
      { id: 'sv09_01', enabled: true, label: { vi: 'Thay dàn áo xe', en: 'Body fairing panel replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_02', enabled: true, label: { vi: 'Phục hồi dàn áo nhựa', en: 'Plastic fairing restoration' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_03', enabled: false, label: { vi: 'Sơn dàn áo', en: 'Fairing painting' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_04', enabled: false, label: { vi: 'Sơn mâm xe', en: 'Wheel rim painting' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_05', enabled: false, label: { vi: 'Sơn lốc máy', en: 'Engine cover painting' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_06', enabled: false, label: { vi: 'Sơn khung sườn', en: 'Frame painting' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_07', enabled: true, label: { vi: 'Đánh bóng bề mặt sơn', en: 'Paint polishing' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_08', enabled: true, label: { vi: 'Xử lý trầy xước', en: 'Scratch touch-up & removal' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_09', enabled: true, label: { vi: 'Thay tem xe', en: 'OEM-style decal replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_10', enabled: true, label: { vi: 'Dán tem trang trí', en: 'Decorative decal application' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_11', enabled: true, label: { vi: 'Bọc lại yên xe', en: 'Seat cover reupholstery' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_12', enabled: true, label: { vi: 'Thay mút yên', en: 'Seat foam replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_13', enabled: true, label: { vi: 'Phục hồi các chi tiết bị oxy hóa', en: 'Oxidized surface restoration' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_14', enabled: true, label: { vi: 'Phục hồi chi tiết kim loại', en: 'Metal trim restoration' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_15', enabled: true, label: { vi: 'Tân trang xe cũ', en: 'Used motorcycle refurbishment' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv09_16', enabled: true, label: { vi: 'Phục hồi xe theo phong cách nguyên bản', en: 'Original-style restoration' }, vehicleTypes: ALL_VEHICLES },
    ],
  },
  {
    code: 'SV_10',
    enabled: false,
    titleVi: 'Vệ sinh và chăm sóc xe',
    titleEn: 'Motorcycle Cleaning & Detailing',
    shortDesc: {
      vi: 'Làm sạch bề mặt, tẩy dầu mỡ gầm máy, vệ sinh mâm bánh và chăm sóc chi tiết nhựa ngoại thất.',
      en: 'Exterior washing, engine and underbody degreasing, chain/wheel cleaning, and trim conditioning.',
    },
    assetId: 'hero-workshop',
    imageFocalPosition: '56% 60%',
    items: [
      { id: 'sv10_01', enabled: true, label: { vi: 'Rửa xe', en: 'Standard motorcycle wash' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_02', enabled: false, label: { vi: 'Rửa xe bọt tuyết', en: 'Snow-foam wash' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_03', enabled: true, label: { vi: 'Vệ sinh xe chuyên sâu', en: 'Deep motorcycle cleaning' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_04', enabled: true, label: { vi: 'Vệ sinh động cơ', en: 'Engine exterior cleaning' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_05', enabled: true, label: { vi: 'Vệ sinh gầm xe', en: 'Underbody cleaning' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_06', enabled: true, label: { vi: 'Tẩy dầu mỡ', en: 'Grease & oil residue removal' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_07', enabled: true, label: { vi: 'Tẩy nhựa đường', en: 'Tar & road grime removal' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_08', enabled: true, label: { vi: 'Vệ sinh mâm và bánh xe', en: 'Wheel & tire cleaning' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_09', enabled: true, label: { vi: 'Vệ sinh nhông sên dĩa', en: 'Chain & sprocket degreasing' }, vehicleTypes: CHAIN_VEHICLES },
      { id: 'sv10_10', enabled: true, label: { vi: 'Đánh bóng xe', en: 'Surface polishing' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_11', enabled: true, label: { vi: 'Dưỡng nhựa đen', en: 'Matte black trim dressing' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv10_12', enabled: false, label: { vi: 'Phủ bảo vệ bề mặt sơn', en: 'Paint protective coating' }, vehicleTypes: ALL_VEHICLES },
    ],
  },
  {
    code: 'SV_11',
    enabled: true,
    titleVi: 'Thay thế phụ tùng và phụ kiện',
    titleEn: 'Spare Parts & Accessories',
    shortDesc: {
      vi: 'Thay thế các phụ tùng hao mòn thường ngày và lắp đặt phụ kiện tiện ích đúng quy định giao thông.',
      en: 'Replacement of everyday wear components and traffic-compliant utility accessories.',
    },
    assetId: 'workshop-parts-bench',
    imageFocalPosition: '62% 54%',
    items: [
      { id: 'sv11_01', enabled: true, label: { vi: 'Thay gương chiếu hậu', en: 'Rearview mirror replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_02', enabled: true, label: { vi: 'Thay tay thắng', en: 'Brake lever replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_03', enabled: true, label: { vi: 'Thay tay côn', en: 'Clutch lever replacement' }, vehicleTypes: CLUTCH_VEHICLES },
      { id: 'sv11_04', enabled: true, label: { vi: 'Thay bao tay', en: 'Handlebar grip replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_05', enabled: true, label: { vi: 'Thay dây ga', en: 'Throttle cable replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_06', enabled: true, label: { vi: 'Thay chân chống', en: 'Side / center stand replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_07', enabled: true, label: { vi: 'Thay ổ khóa', en: 'Key & lock cylinder replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_08', enabled: true, label: { vi: 'Thay yên xe', en: 'Seat assembly replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_09', enabled: true, label: { vi: 'Thay gác chân', en: 'Footrest / peg replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_10', enabled: true, label: { vi: 'Thay công tắc', en: 'Handlebar switch replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_11', enabled: true, label: { vi: 'Thay đèn xe', en: 'Headlight / bulb replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_12', enabled: true, label: { vi: 'Thay đồng hồ', en: 'Instrument cluster replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_13', enabled: true, label: { vi: 'Thay dàn nhựa', en: 'Plastic body panel replacement' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_14', enabled: true, label: { vi: 'Lắp giá đỡ điện thoại', en: 'Phone mount installation' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_15', enabled: true, label: { vi: 'Lắp baga', en: 'Cargo rack installation' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_16', enabled: true, label: { vi: 'Lắp thùng chứa đồ', en: 'Top-box / storage case installation' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv11_17', enabled: false, label: { vi: 'Lắp thiết bị chống trộm', en: 'Anti-theft alarm installation' }, vehicleTypes: ALL_VEHICLES },
      {
        id: 'sv11_18',
        enabled: true,
        label: {
          vi: 'Lắp đặt phụ kiện phù hợp với quy định giao thông',
          en: 'Road-regulation compliant accessory fitting',
        },
        vehicleTypes: ALL_VEHICLES,
      },
    ],
  },
  {
    code: 'SV_12',
    enabled: true,
    titleVi: 'Bảo dưỡng định kỳ và kiểm tra tổng thể',
    titleEn: 'General Maintenance & Inspection',
    shortDesc: {
      vi: 'Kiểm tra đồng bộ các cụm chi tiết an toàn định kỳ, chuẩn bị trước chuyến đi xa hoặc kiểm tra trước khi mua xe cũ.',
      en: 'Multi-point safety inspection for routine upkeep, long-distance rides, or pre-purchase used-bike checks.',
    },
    assetId: 'hero-workshop',
    imageFocalPosition: '50% 60%',
    items: [
      { id: 'sv12_01', enabled: true, label: { vi: 'Kiểm tra động cơ', en: 'Engine condition check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_02', enabled: true, label: { vi: 'Kiểm tra hệ thống truyền động', en: 'Drivetrain / CVT check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_03', enabled: true, label: { vi: 'Kiểm tra hệ thống phanh', en: 'Brake system check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_04', enabled: true, label: { vi: 'Kiểm tra lốp và áp suất lốp', en: 'Tire wear & pressure check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_05', enabled: true, label: { vi: 'Kiểm tra hệ thống điện', en: 'Electrical & lighting check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_06', enabled: true, label: { vi: 'Kiểm tra ắc quy', en: 'Battery voltage & health check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_07', enabled: true, label: { vi: 'Kiểm tra hệ thống giảm xóc', en: 'Front & rear suspension check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_08', enabled: true, label: { vi: 'Kiểm tra dầu nhớt', en: 'Oil level & condition check' }, vehicleTypes: ALL_VEHICLES },
      {
        id: 'sv12_09',
        enabled: true,
        label: { vi: 'Kiểm tra nước làm mát', en: 'Coolant level check' },
        vehicleTypes: ALL_VEHICLES,
        conditionNote: { vi: 'Áp dụng xe làm mát bằng dung dịch', en: 'For liquid-cooled models' },
      },
      { id: 'sv12_10', enabled: true, label: { vi: 'Kiểm tra các vị trí rò rỉ', en: 'Fluid & oil leak check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_11', enabled: true, label: { vi: 'Kiểm tra và siết lại các vị trí liên kết', en: 'Fastener & bolt torque check' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_12', enabled: true, label: { vi: 'Bảo dưỡng xe trước chuyến đi xa', en: 'Pre-trip motorcycle inspection' }, vehicleTypes: ALL_VEHICLES },
      { id: 'sv12_13', enabled: true, label: { vi: 'Kiểm tra xe trước và sau khi mua xe cũ', en: 'Pre / post-purchase used bike inspection' }, vehicleTypes: ALL_VEHICLES },
    ],
  },
];
