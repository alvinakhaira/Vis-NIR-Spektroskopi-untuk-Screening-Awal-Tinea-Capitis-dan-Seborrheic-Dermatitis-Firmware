#include <math.h>
#include <string.h>

void score(double * input, double * output) {
    double var0;
    var0 = pow(21.369006194880324 * (0.48663 * input[0] + 0.58887 * input[1]) + 0.0, 3.0);
    double var1;
    var1 = pow(21.369006194880324 * (0.48646 * input[0] + 0.5889 * input[1]) + 0.0, 3.0);
    double var2;
    var2 = pow(21.369006194880324 * (0.4863 * input[0] + 0.58893 * input[1]) + 0.0, 3.0);
    double var3;
    var3 = pow(21.369006194880324 * (0.48933 * input[0] + 0.59485 * input[1]) + 0.0, 3.0);
    double var4;
    var4 = pow(21.369006194880324 * (0.49503 * input[0] + 0.60552 * input[1]) + 0.0, 3.0);
    double var5;
    var5 = pow(21.369006194880324 * (0.49614 * input[0] + 0.61536 * input[1]) + 0.0, 3.0);
    double var6;
    var6 = pow(21.369006194880324 * (0.6621 * input[0] + 0.66026 * input[1]) + 0.0, 3.0);
    double var7;
    var7 = pow(21.369006194880324 * (0.86915 * input[0] + 0.87043 * input[1]) + 0.0, 3.0);
    double var8;
    var8 = pow(21.369006194880324 * (0.9427 * input[0] + 0.94313 * input[1]) + 0.0, 3.0);
    double var9;
    var9 = pow(21.369006194880324 * (0.93875 * input[0] + 0.94144 * input[1]) + 0.0, 3.0);
    double var10;
    var10 = pow(21.369006194880324 * (0.48885 * input[0] + 0.59167 * input[1]) + 0.0, 3.0);
    double var11;
    var11 = pow(21.369006194880324 * (0.48816 * input[0] + 0.59072 * input[1]) + 0.0, 3.0);
    double var12;
    var12 = pow(21.369006194880324 * (0.48748 * input[0] + 0.58978 * input[1]) + 0.0, 3.0);
    double var13;
    var13 = pow(21.369006194880324 * (0.48697 * input[0] + 0.58916 * input[1]) + 0.0, 3.0);
    
    double temp_array[3] = {
        -3.57150484831992 + var0 * -0.0 + var1 * -0.0 + var2 * -0.0 + var3 * -0.0 + var4 * -0.0 + var5 * -0.0017247448389844228 + var6 * 0.0017247448389844228 + var7 * 0.0 + var8 * 0.0, 4.122888593304425 + var9 * -8.867425059568694 + var10 * -0.0 + var11 * -0.0 + var12 * -0.0 + var13 * -0.0 + var6 * 0.0 + var7 * 0.3690356116068498 + var8 * 8.4983894479618, 97.33478273281749 + var9 * -0.0 + var10 * -30.448900501435663 + var11 * -100.0 + var12 * -100.0 + var13 * -100.0 + var0 * 100.0 + var1 * 100.0 + var2 * 100.0 + var3 * 2.9582500240424214 + var4 * 27.49065047739317 + var5 * 0.0
    };

    memcpy(output, temp_array, 3 * sizeof(double));
}

int prediksi_kelas(float* input_float) {
    
    double input_double[2];
    
    input_double[0] = (double)input_float[4]; // Mengambil kanal F5 untuk input[0] model
    input_double[1] = (double)input_float[7]; // Mengambil kanal F8 untuk input[1] model

    // 2. Siapkan wadah hasil margin
    double margins[3];
    
    // 3. Panggil fungsi m2cgen (murni menggunakan data reflektansi 0-1)
    score(input_double, margins);

    // 4. Sistem Voting One-vs-One (OvO)
    int votes[3] = {0, 0, 0};
    
    // Margin 0: Kelas 0 vs Kelas 1
    if (margins[0] > 0) votes[0]++; 
    else votes[1]++;
    
    // Margin 1: Kelas 0 vs Kelas 2
    if (margins[1] > 0) votes[0]++; 
    else votes[2]++;
    
    // Margin 2: Kelas 1 vs Kelas 2
    if (margins[2] > 0) votes[1]++; 
    else votes[2]++;

    // 5. Mencari hasil prediksi dengan suara terbanyak
    int hasil_prediksi = 0;
    int max_votes = votes[0];
    for (int i = 1; i < 3; i++) {
        if (votes[i] > max_votes) {
            max_votes = votes[i];
            hasil_prediksi = i;
        }
    }
    
    return hasil_prediksi;
}
