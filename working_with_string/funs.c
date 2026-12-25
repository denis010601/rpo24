#include <string.h>
#include <ctype.h>

int count_vowels(const char* str) {
    int count = 0;

    for(int i = 0; str[i] != '\0'; i++) {
        char c = tolower(str[i]);

        if (strchr("aeiouy", c) != NULL) {
            count++;
        }

    }

    return count;
}



void upper_first_char(char* str) {
    if (strlen(str) < 2) return;

    if (str[0] > 96 && str[0] < 123) {
        str[0] = str[0] - 16;

    }

    for(int i = 1; str[i] != '\0'; i++) {
        
        if (str[i] > 96 && str[i] < 123) {
            str[i] = str[i] - 16;

        }

    }

    
}


float calculate_discount(float price, float percent) {
    float discount = price * percent / 100;
    float final_price = price - discount;

    return final_price;
}



