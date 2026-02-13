/**
 * Gallery Module
 * Gerencia os dados da galeria de fotos
 */

// Lista completa de todas as fotos
const photos = [
    'DSC_4056.JPG', 'DSC_4061.JPG', 'DSC_4076.JPG', 'DSC_4079.JPG',
    'DSC_4082.JPG', 'DSC_4086.JPG', 'DSC_4092.JPG', 'DSC_4094.JPG',
    'DSC_4101.JPG', 'DSC_4104.JPG', 'DSC_4104(1).JPG', 'DSC_4105.JPG',
    'DSC_4109.JPG', 'DSC_4113.JPG', 'DSC_4116.JPG', 'DSC_4117.JPG',
    'DSC_4125.JPG', 'DSC_4127.JPG', 'DSC_4128.JPG', 'DSC_4130.JPG',
    'DSC_4132.JPG', 'DSC_4156.JPG', 'DSC_4157.JPG', 'DSC_4164.JPG',
    'DSC_4172.JPG', 'DSC_4179.JPG', 'DSC_4180.JPG', 'DSC_4183.JPG',
    'DSC_4190.JPG', 'DSC_4191.JPG', 'DSC_4199.JPG', 'DSC_4203.JPG',
    'DSC_4205.JPG', 'DSC_4209.JPG', 'DSC_4218.JPG', 'DSC_4223.JPG',
    'DSC_4225.JPG', 'DSC_4232.JPG', 'DSC_4239.JPG', 'DSC_4243.JPG',
    'DSC_4251.JPG', 'DSC_4254.JPG', 'DSC_4259.JPG', 'DSC_4284.JPG',
    'DSC_4286.JPG', 'DSC_4288.JPG', 'DSC_4350.JPG', 'DSC_4351.JPG',
    'DSC_4353.JPG', 'DSC_4354.JPG', 'DSC_4355.JPG', 'DSC_4366.JPG',
    'DSC_4373.JPG', 'DSC_4377.JPG', 'DSC_4392.JPG', 'DSC_4393.JPG',
    'DSC_4394.JPG', 'DSC_4395.JPG', 'DSC_4397.JPG', 'DSC_4398.JPG',
    'DSC_4398(1).JPG', 'DSC_4403.JPG', 'DSC_4407.JPG', 'DSC_4411.JPG',
    'DSC_4413.JPG', 'DSC_4416.JPG', 'DSC_4418.JPG', 'DSC_4419.JPG',
    'DSC_4446.JPG', 'DSC_4493.JPG', 'DSC_4494.JPG'
];

/**
 * Retorna a lista de fotos
 * @returns {Array<string>} Array com os nomes dos arquivos de fotos
 */
function getPhotos() {
    return photos;
}

// Exportar para uso global
window.getPhotos = getPhotos;

console.log(`📸 Gallery data loaded: ${photos.length} photos available`);

// Made with Bob
